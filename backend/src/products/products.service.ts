import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ElasticsearchService } from '@nestjs/elasticsearch';

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(
    private prisma: PrismaService,
    private readonly elasticsearchService: ElasticsearchService
  ) {}

  async onModuleInit() {
    // Optionally sync products to elasticsearch on startup
    // Note: Wrapping in try-catch because Docker might be offline
    try {
      const exists = await this.elasticsearchService.indices.exists({ index: 'products' });
      if (!exists) {
        await this.elasticsearchService.indices.create({ index: 'products' });
        const products = await this.prisma.product.findMany();
        for (const product of products) {
          await this.elasticsearchService.index({
            index: 'products',
            id: product.id,
            document: {
              name: product.name,
              description: product.description,
            }
          });
        }
      }
    } catch (e) {
      console.warn('Elasticsearch sync failed - is the cluster running?');
    }
  }

  findAll() {
    return this.prisma.product.findMany();
  }

  findOne(id: string) {
    return this.prisma.product.findUnique({
      where: { id },
    });
  }

  async search(query: string) {
    try {
      const result = await this.elasticsearchService.search({
        index: 'products',
        query: {
          multi_match: {
            query,
            fields: ['name^3', 'description'],
            fuzziness: 'AUTO'
          }
        }
      });
      const hits = result.hits.hits.map((hit: any) => hit._source);
      
      // Map back to DB products
      const products = await this.prisma.product.findMany({
        where: {
          name: {
            in: hits.map(h => h.name)
          }
        }
      });
      return products;
    } catch (e) {
      console.warn('Elasticsearch search failed, falling back to database LIKE search.');
      return this.prisma.product.findMany({
        where: {
          OR: [
            { name: { contains: query, mode: 'insensitive' } },
            { description: { contains: query, mode: 'insensitive' } }
          ]
        }
      });
    }
  }
}

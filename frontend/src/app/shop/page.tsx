import ProductCard from "@/components/ProductCard";
import { fetchProducts } from "@/lib/api";
import Link from "next/link";

export const revalidate = 60; // Next.js SSR cache revalidation

export default async function ShopPage(props: {
  searchParams: Promise<{ size?: string }>;
}) {
  const searchParams = await props.searchParams;
  const products = await fetchProducts();

  return (
    <main className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-stack-md gap-4">
        <div>
          <h1 className="font-display-lg text-display-lg text-primary mb-2">Shop All Jars</h1>
          <p className="font-body-lg text-on-surface-variant">Discover the pure essence of Vedic wellness.</p>
        </div>
        
        {/* Simple Filter */}
        <div className="flex gap-2">
          <Link href="/shop" className={`px-4 py-2 rounded-full border ${!searchParams.size ? 'bg-primary text-on-primary border-primary' : 'border-outline-variant text-on-surface hover:bg-surface-variant'}`}>
            All
          </Link>
          <Link href="/shop?size=500ml" className={`px-4 py-2 rounded-full border ${searchParams.size === '500ml' ? 'bg-primary text-on-primary border-primary' : 'border-outline-variant text-on-surface hover:bg-surface-variant'}`}>
            500ml
          </Link>
          <Link href="/shop?size=1l" className={`px-4 py-2 rounded-full border ${searchParams.size === '1l' ? 'bg-primary text-on-primary border-primary' : 'border-outline-variant text-on-surface hover:bg-surface-variant'}`}>
            1L
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}

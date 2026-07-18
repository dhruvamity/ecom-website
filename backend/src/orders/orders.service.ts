import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { PrismaService } from '../prisma/prisma.service';

const Razorpay = require('razorpay');

@Injectable()
export class OrdersService {
  private razorpay: any;

  constructor(private prisma: PrismaService) {
    this.razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || 'dummy_key_id',
      key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_key_secret',
    });
  }

  async create(createOrderDto: CreateOrderDto) {
    const userId = createOrderDto.userId || 'guest_user';
    // Calculate total amount
    const totalAmount = createOrderDto.items.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);

    // Create Razorpay Order
    let razorpayOrderId = null;
    try {
      const rpOrder = await this.razorpay.orders.create({
        amount: Math.round(totalAmount * 100), // amount in smallest currency unit (paise)
        currency: 'INR',
        receipt: `receipt_${Date.now()}`
      });
      razorpayOrderId = rpOrder.id;
    } catch (e) {
      console.warn('Razorpay order creation failed (are keys valid?):', e.message);
    }

    // Create the order
    const order = await this.prisma.order.create({
      data: {
        userId: userId,
        totalAmount,
        status: 'PENDING',
        orderItems: {
          create: createOrderDto.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        orderItems: true,
      },
    });

    return { ...order, razorpayOrderId };
  }

  findAll() {
    return this.prisma.order.findMany({
      include: { orderItems: true },
    });
  }

  findByUser(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: { 
        orderItems: {
          include: {
            product: true
          }
        } 
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  findOne(id: string) {
    return this.prisma.order.findUnique({
      where: { id },
      include: { orderItems: true },
    });
  }

  update(id: string, updateOrderDto: UpdateOrderDto) {
    return this.prisma.order.update({
      where: { id },
      data: updateOrderDto as any,
    });
  }

  remove(id: string) {
    return this.prisma.order.delete({
      where: { id },
    });
  }
}

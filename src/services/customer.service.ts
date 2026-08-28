import { prisma } from '@/lib/prisma';
import { CustomerDTO } from '@/types';

export class CustomerService {
  static async upsertCustomer(data: {
    name: string;
    email: string;
    phone?: string | null;
  }): Promise<CustomerDTO> {
    const email = data.email.toLowerCase().trim();
    const existing = await prisma.customer.findUnique({
      where: { email },
    });

    if (existing) {
      const updated = await prisma.customer.update({
        where: { email },
        data: {
          name: data.name.trim() || existing.name,
          phone: data.phone?.trim() ?? existing.phone,
        },
      });
      return updated;
    }

    const created = await prisma.customer.create({
      data: {
        name: data.name.trim(),
        email,
        phone: data.phone?.trim() || null,
      },
    });

    return created;
  }

  static async getCustomerById(id: string): Promise<CustomerDTO | null> {
    return prisma.customer.findUnique({
      where: { id },
      include: {
        carts: {
          orderBy: { updatedAt: 'desc' },
          take: 5,
        },
        orders: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
    });
  }

  static async getCustomerByEmail(email: string): Promise<CustomerDTO | null> {
    return prisma.customer.findUnique({
      where: { email: email.toLowerCase().trim() },
    });
  }

  static async getAllCustomers(): Promise<CustomerDTO[]> {
    return prisma.customer.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { carts: true, orders: true },
        },
      },
    });
  }
}

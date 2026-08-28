import { prisma } from '@/lib/prisma';
import { ProductDTO } from '@/types';

export class ProductService {
  private static mapToDTO(product: any): ProductDTO {
    return {
      ...product,
      images: typeof product.images === 'string' ? JSON.parse(product.images) : product.images,
      tags: typeof product.tags === 'string' ? JSON.parse(product.tags) : product.tags,
      specifications:
        typeof product.specifications === 'string'
          ? JSON.parse(product.specifications)
          : product.specifications,
    };
  }

  static async getAllProducts(params?: {
    category?: string;
    search?: string;
    brand?: string;
    isFeatured?: boolean;
    isPopular?: boolean;
    minPrice?: number;
    maxPrice?: number;
    inStockOnly?: boolean;
    sortBy?: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  }): Promise<ProductDTO[]> {
    const where: any = {};

    if (params?.category && params.category !== 'all') {
      where.category = { equals: params.category };
    }

    if (params?.brand && params.brand !== 'all') {
      where.brand = { equals: params.brand };
    }

    if (params?.isFeatured) {
      where.isFeatured = true;
    }

    if (params?.isPopular) {
      where.isPopular = true;
    }

    if (params?.inStockOnly) {
      where.stock = { gt: 0 };
    }

    if (params?.minPrice !== undefined || params?.maxPrice !== undefined) {
      where.price = {};
      if (params?.minPrice !== undefined) where.price.gte = params.minPrice;
      if (params?.maxPrice !== undefined) where.price.lte = params.maxPrice;
    }

    if (params?.search && params.search.trim()) {
      const q = params.search.trim();
      where.OR = [
        { name: { contains: q } },
        { description: { contains: q } },
        { brand: { contains: q } },
        { category: { contains: q } },
        { tags: { contains: q } },
      ];
    }

    let orderBy: any = { isFeatured: 'desc' };
    if (params?.sortBy === 'price-asc') orderBy = { price: 'asc' };
    else if (params?.sortBy === 'price-desc') orderBy = { price: 'desc' };
    else if (params?.sortBy === 'rating') orderBy = { rating: 'desc' };
    else if (params?.sortBy === 'newest') orderBy = { createdAt: 'desc' };

    const products = await prisma.product.findMany({
      where,
      orderBy,
    });

    return products.map(this.mapToDTO);
  }

  static async getProductById(id: string): Promise<ProductDTO | null> {
    const product = await prisma.product.findUnique({
      where: { id },
    });
    if (!product) return null;
    return this.mapToDTO(product);
  }

  static async getCategories(): Promise<string[]> {
    const products = await prisma.product.findMany({
      select: { category: true },
      distinct: ['category'],
    });
    return products.map((p) => p.category);
  }

  static async getRelatedProducts(productId: string, limit = 4): Promise<ProductDTO[]> {
    const current = await prisma.product.findUnique({ where: { id: productId } });
    if (!current) return [];

    const related = await prisma.product.findMany({
      where: {
        category: current.category,
        id: { not: productId },
      },
      take: limit,
    });

    return related.map(this.mapToDTO);
  }
}

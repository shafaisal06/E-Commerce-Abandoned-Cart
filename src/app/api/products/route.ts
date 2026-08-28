import { NextRequest, NextResponse } from 'next/server';
import { ProductService } from '@/services/product.service';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || undefined;
    const search = searchParams.get('search') || undefined;
    const brand = searchParams.get('brand') || undefined;
    const isFeatured = searchParams.get('featured') === 'true' ? true : undefined;
    const isPopular = searchParams.get('popular') === 'true' ? true : undefined;
    const minPrice = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined;
    const inStockOnly = searchParams.get('inStock') === 'true' ? true : undefined;
    const sortBy = (searchParams.get('sortBy') as any) || undefined;

    const products = await ProductService.getAllProducts({
      category,
      search,
      brand,
      isFeatured,
      isPopular,
      minPrice,
      maxPrice,
      inStockOnly,
      sortBy,
    });

    const categories = await ProductService.getCategories();

    return NextResponse.json({
      success: true,
      count: products.length,
      categories,
      products,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

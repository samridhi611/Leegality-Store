import type { Product, ClientFilters } from '../types';

export function applyClientFilters(
  products: Product[],
  { minPrice, maxPrice, brands }: ClientFilters
): Product[] {
  return products.filter((product) => {
    const aboveMin = minPrice === '' || product.price >= Number(minPrice);
    const belowMax = maxPrice === '' || product.price <= Number(maxPrice);
    const matchesBrand =
      brands.length === 0 || brands.includes(product.brand);

    return aboveMin && belowMax && matchesBrand;
  });
}

export function extractUniqueBrands(products: Product[]): string[] {
  return [...new Set(products.map((p) => p.brand).filter(Boolean))].sort();
}
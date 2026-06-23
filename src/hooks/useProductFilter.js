import { useMemo } from 'react';
import { PRODUCTS } from '../data/mockData';

export const FILTER_CATEGORIES = [
  { id: 'all', name: 'All Gear' },
  { id: 'drift', name: 'Drift Kings' },
  { id: 'crawler', name: 'Crawlers' },
  { id: 'basher', name: 'Offers' },
  { id: 'nitro', name: 'Nitro Gas' },
  { id: 'upgrades', name: 'Car Parts' },
];

export const useProductFilter = ({
  searchQuery = '',
  activeCategory = 'all',
  priceRange = 700,
  sortBy = 'relevance',
  productIds = null,
}) => {
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.power.toLowerCase().includes(query) ||
        (product.scale && product.scale.toLowerCase().includes(query)) ||
        product.category.toLowerCase().includes(query);

      const matchesPrice = product.price <= priceRange;

      const matchesIds = !productIds || productIds.includes(product.id);

      return matchesCategory && matchesSearch && matchesPrice && matchesIds;
    });
  }, [activeCategory, searchQuery, priceRange, productIds]);

  const sortedProducts = useMemo(() => {
    const productsCopy = [...filteredProducts];
    if (sortBy === 'price-asc') {
      return productsCopy.sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return productsCopy.sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating') {
      return productsCopy.sort((a, b) => b.rating - a.rating);
    }
    return productsCopy;
  }, [filteredProducts, sortBy]);

  return { filteredProducts, sortedProducts, totalCount: sortedProducts.length };
};

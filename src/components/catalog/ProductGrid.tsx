import React from 'react';
import { Product } from '@/types/product';
import ProductCard from './ProductCard';
import EmptyState from '../shared/EmptyState';

interface ProductGridProps {
  products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  if (products.length === 0) {
    return (
      <EmptyState
        title="No candles found"
        description="Try adjusting your filters or search terms to find what you're looking for."
        actionLabel="Clear all filters"
        onAction={() => window.location.href = '/catalog'}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;

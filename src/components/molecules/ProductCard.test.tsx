import { render, screen, cleanup } from '@testing-library/react';
import { ProductCard } from './ProductCard';
import { Product } from '../../api/productService';
import { describe, it, expect, afterEach } from '@rstest/core';

afterEach(() => {
  cleanup();
});

const mockProduct: Product = {
  id: 1,
  title: 'Essence Mascara Lash Princess',
  price: 9.99,
  description: 'The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects.',
  brand: 'Essence',
  sku: 'BEA-ESS-ESS-001',
  image: 'https://example.com/image.jpg'
};

describe('ProductCard', () => {
  it('renders product title correctly', () => {
    render(<ProductCard product={mockProduct} />);
    
    const titleElement = screen.getByRole('heading', { name: /Essence Mascara Lash Princess/i });
    expect(titleElement).toBeInTheDocument();
  });

  it('renders product price correctly', () => {
    render(<ProductCard product={mockProduct} />);
    
    const priceElement = screen.getByText(/\$9.99/i);
    expect(priceElement).toBeInTheDocument();
  });

  it('renders product image with correct alt text', () => {
    render(<ProductCard product={mockProduct} />);
    
    const imageElement = screen.getByAltText(/Essence Mascara Lash Princess/i);
    expect(imageElement).toBeInTheDocument();
    expect(imageElement).toHaveAttribute('src', mockProduct.image);
  });
});

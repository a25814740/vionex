import { describe, it, expect } from 'vitest';
import { products } from '../src/data/products.js';

// 基本資料檢查，確保產品資料可被測試。
describe('products data', () => {
  it('should include three products', () => {
    expect(products.length).toBe(3);
  });

  it('each product should include a route', () => {
    products.forEach((product) => {
      expect(product.route).toMatch(/^\/products/);
    });
  });
});

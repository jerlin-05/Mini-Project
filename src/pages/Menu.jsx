import { products } from '../data/product';
import ProductCard from '../components/ProductCard';

export default function Menu({ addToCart }) {
  return (
    <div className="menu">
      <h2>Our Menu</h2>
      <div className="product-list">
        {products.map(p => (
          <ProductCard key={p.id} product={p} onAdd={addToCart} />
        ))}
      </div>
    </div>
  );
}

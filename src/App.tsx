import { type Product } from "./components/ProductCard";
import { ProductCard } from "./components/ProductCard";

function App() {
  const handleAddToCart = (item: Product) => {
    alert(`Товар "${item.title}" добавлен в корзину`);
  };

  const firstProduct: Product = {
    title: "Air Jordan 1 «Shattered Backboard»",
    id: 1,
    price: 35000,
    status: "in_stock",
    sizes: [44],
  };

  const secondProduct: Product = {
    title: "New Balance 990v3",
    id: 2,
    price: 28000,
    status: "out_of_stock",
    discountPercent: 20,
    sizes: [40, 41, 42, 43, 44, 45],
  };

  return (
    <div>
      <ProductCard product={firstProduct} onAddToCart={handleAddToCart} />
      <ProductCard product={secondProduct} onAddToCart={handleAddToCart} />
    </div>
  );
}
export default App;

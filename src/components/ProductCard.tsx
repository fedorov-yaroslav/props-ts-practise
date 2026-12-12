interface ProductCardProps {
  product: Product;
	onAddToCart?: (product: Product) => void;
}

export interface Product {
  title: string;
  id: number;
  price: number;
  status: "in_stock" | "out_of_stock";
  discountPercent?: number;
  sizes: number[];
}

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  return (
    <div style={{ border: "1px solid black", padding: "12px", width: "350px" }}>
      <h2>{product.title}</h2>
      {product.discountPercent ? (
        <p>
          Стоимость: {(product.price * (100 - product.discountPercent)) / 100}
        </p>
      ) : (
        <p>Стоимость: {product.price}</p>
      )}
      {product.discountPercent && (
        <p>Скидка: {(product.price * product.discountPercent) / 100}</p>
      )}
      {product.status === "in_stock" ? "В наличии" : "Нет в наличии"}
      <button
        disabled={product.status === "out_of_stock"}
        style={{ margin: "4px 8px" }}
				onClick={() => onAddToCart?.(product)}
      >
        Купить
      </button>
      {<p>Размеры: {product.sizes.length > 0 && product.sizes.join(", ")}</p>}
    </div>
  );
};

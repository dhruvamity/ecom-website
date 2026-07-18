"use client";
import { useCart } from "@/context/CartContext";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="flex flex-col gap-4 group cursor-pointer">
      <div className="aspect-[4/3] rounded-2xl bg-surface-container-lowest shadow-sm border border-surface-variant overflow-hidden p-6 flex items-center justify-center relative transition-transform duration-300 group-hover:shadow-md group-hover:-translate-y-1">
        <img alt={product.name} className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" src={product.imageUrl} />
        {product.id === 'prod_vedic_500' && (
          <div className="absolute top-4 left-4 bg-secondary text-on-secondary px-3 py-1 rounded-full text-xs font-bold tracking-wide">BEST SELLER</div>
        )}
      </div>
      <div className="flex flex-col items-center text-center">
        <div className="font-title-md text-title-md text-on-surface mb-1">{product.name}</div>
        <div className="font-body-lg text-primary font-medium mb-4">₹{product.price}</div>
        <button onClick={() => addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            variant: product.name,
            image: product.imageUrl
          })} 
          className="bg-primary text-on-primary w-full max-w-[200px] h-10 rounded-full flex items-center justify-center mx-auto hover:bg-primary/90 transition-colors shadow-sm font-medium gap-2"
        >
          <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span> Add to Cart
        </button>
      </div>
    </div>
  );
}

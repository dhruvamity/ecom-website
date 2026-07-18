"use client";
import { useCart } from "@/context/CartContext";

type Product = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
};

export default function AddToCartButton({ product, variant }: { product: Product; variant: string }) {
  const { addToCart } = useCart();

  return (
    <button 
      onClick={() => addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        variant,
        image: product.imageUrl
      })}
      className="w-full py-4 bg-primary text-on-primary rounded-xl font-title-md text-title-md hover:bg-primary/90 transition-colors shadow-lg active:scale-[1.02]"
    >
      Add to Cart
    </button>
  );
}

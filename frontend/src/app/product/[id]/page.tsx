import { fetchProduct } from "@/lib/api";
import AddToCartButton from "@/components/AddToCartButton";
import { notFound } from "next/navigation";

export const revalidate = 60;

export default async function Page({ params }: { params: { id: string } }) {
  const product = await fetchProduct(params.id);

  if (!product) {
    notFound();
  }

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-md">
      {/* Product Main Section */}
      <div className="flex flex-col md:flex-row gap-gutter">
        {/* Image Gallery */}
        <div className="w-full md:w-1/2 flex justify-center items-center bg-surface-container rounded-xl overflow-hidden shadow-[0_15px_30px_rgba(119,87,77,0.15)]">
          <img alt={product.name} className="w-full h-auto object-cover max-h-[500px]" src={product.imageUrl} />
        </div>
        
        {/* Product Details */}
        <div className="w-full md:w-1/2 flex flex-col gap-stack-sm pt-stack-sm">
          {/* Badges */}
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-tertiary text-on-tertiary rounded-full font-label-sm text-label-sm">A2 Vedic</span>
            <span className="px-3 py-1 bg-surface-variant text-on-surface-variant rounded-full font-label-sm text-label-sm">Hand-Churned</span>
          </div>
          
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary">{product.name}</h1>
          
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            {product.description}
          </p>
          
          <div className="font-title-md text-title-md text-primary mt-2">
            ₹ {product.price.toFixed(2)}
          </div>
          
          {/* Quantity Selector */}
          <div className="mt-stack-sm">
            <label className="font-label-sm text-label-sm text-on-surface-variant block mb-2">Select Size</label>
            <div className="flex flex-wrap gap-2">
              <button className="px-4 py-2 border-2 border-primary bg-primary-container/10 text-primary font-body-md rounded-lg focus:outline-none font-medium">Standard</button>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex flex-col gap-3 mt-stack-md">
            <AddToCartButton product={product} variant="Standard" />
            <button className="w-full py-4 border border-secondary text-secondary bg-surface rounded-xl font-title-md text-title-md hover:bg-surface-variant transition-colors active:scale-[1.02]">
              Buy Now
            </button>
          </div>
        </div>
      </div>
      
      {/* Info Tabs */}
      <div className="mt-stack-lg border-t border-outline-variant pt-stack-md">
        <div className="flex gap-gutter border-b border-outline-variant overflow-x-auto pb-2">
          <button className="font-title-md text-title-md text-primary border-b-2 border-primary pb-2 whitespace-nowrap">Benefits</button>
          <button className="font-title-md text-title-md text-on-surface-variant hover:text-primary transition-colors pb-2 whitespace-nowrap">Usage</button>
          <button className="font-title-md text-title-md text-on-surface-variant hover:text-primary transition-colors pb-2 whitespace-nowrap">Process</button>
        </div>
        <div className="py-stack-md font-body-md text-on-surface-variant">
          <p>Rich in Omega-3, vitamins A, D, E, and K. Promotes healthy digestion, glowing skin, and overall vitality according to ancient Ayurvedic principles.</p>
        </div>
      </div>
    </main>
  );
}

import ProductCard from "@/components/ProductCard";
import { fetchProducts } from "@/lib/api";
import Link from "next/link";

export const revalidate = 60; // Next.js SSR cache revalidation

export default async function Page() {
  const products = await fetchProducts();

  return (
    <main className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col gap-stack-lg pt-stack-md pb-stack-lg">
      {/* Hero Carousel (Horizontal) */}
      <section className="w-full">
        <div className="w-full relative rounded-2xl overflow-hidden shadow-lg h-64 md:h-[500px]">
          <img alt="Sacred Nourishment from Local Heritage" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfBBoa37PfaOaz54pltag1tb2_-zfSC3jC51d8LuNYfWam33Tx29zf4lnym-UIBOTRb0uZ69l_0GWS8aD0vN8vjgNhh5phXaqPLxz2uJGPnqal456sQTTq6NtZJOpMreFOKUtsGK0JzkG_HbMNRTrm_M4hkqcR4FSmghlDu0tVyhU3TB8zm1u3z4sbxdQ5tXrB_ZCK_ko7P1zcAgmizqaxvwaktxjAf9f5_YdmcMSW6JLaFAuYbHE2x8EGR2i5csrMbZM" />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-tint/90 via-surface-tint/60 to-transparent flex flex-col justify-center p-gutter md:p-12">
            <div className="max-w-[80%] md:max-w-2xl text-on-primary">
              <h2 className="font-display-lg text-display-lg mb-4 text-surface-bright drop-shadow-md">Sacred Nourishment</h2>
              <p className="font-body-lg text-body-lg mb-8 text-surface-container-low drop-shadow max-w-lg">Experience the purity of traditional Ayurvedic wellness with our handcrafted, grass-fed bilona cow ghee.</p>
              <Link href="/shop" className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-sm text-label-sm uppercase tracking-wider hover:bg-primary-container hover:text-on-primary-container transition-all shadow-md active:scale-95 inline-block w-max">Explore Collection</Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Search Bar (Desktop Optimized) */}
      <section className="w-full max-w-3xl mx-auto hidden md:block mt-4">
        <div className="relative flex items-center bg-surface-container-lowest rounded-full shadow-md overflow-hidden border border-outline-variant focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all h-14">
          <span className="material-symbols-outlined text-on-surface-variant pl-6 absolute left-0 text-xl" data-icon="search">search</span>
          <input className="w-full bg-transparent border-none py-3 pl-14 pr-6 font-body-md text-on-surface focus:ring-0 placeholder:text-on-surface-variant/60 text-lg" placeholder="Search for pure ghee, gift boxes..." type="text" />
          <button className="bg-primary text-on-primary px-6 py-2 rounded-full mr-2 font-medium hover:bg-primary/90 transition-colors">Search</button>
        </div>
      </section>

      {/* Horizontal Product Grid */}
      <section className="w-full">
        <div className="flex justify-between items-end mb-stack-md">
          <h3 className="font-headline-lg text-headline-lg text-on-surface">Featured Jars</h3>
          <Link className="font-title-md text-primary hover:underline flex items-center gap-1" href="/shop">
            See All <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Compact Shop by Quantity */}
      <section className="w-full mt-8">
        <h3 className="font-headline-lg text-headline-lg text-on-surface mb-stack-md text-center">Shop by Quantity</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {/* 500ml */}
          <Link href="/shop?size=500ml" className="group rounded-2xl bg-surface-container-low border border-surface-variant py-8 flex flex-col items-center justify-center hover:bg-surface-container hover:shadow-md transition-all duration-300">
            <span className="material-symbols-outlined text-primary text-4xl mb-4 group-hover:scale-110 transition-transform" data-icon="experiment">experiment</span>
            <span className="font-title-md text-title-md text-on-surface">500ml</span>
          </Link>
          {/* 1L */}
          <Link href="/shop?size=1l" className="group rounded-2xl bg-surface-container-low border border-surface-variant py-8 flex flex-col items-center justify-center hover:bg-surface-container hover:shadow-md transition-all duration-300">
            <span className="material-symbols-outlined text-primary text-4xl mb-4 group-hover:scale-110 transition-transform" data-icon="water_drop">water_drop</span>
            <span className="font-title-md text-title-md text-on-surface">1 L</span>
          </Link>
          {/* 2L */}
          <Link href="/shop?size=2l" className="group rounded-2xl bg-surface-container-low border border-surface-variant py-8 flex flex-col items-center justify-center hover:bg-surface-container hover:shadow-md transition-all duration-300">
            <span className="material-symbols-outlined text-primary text-4xl mb-4 group-hover:scale-110 transition-transform" data-icon="kettle">kettle</span>
            <span className="font-title-md text-title-md text-on-surface">2 L</span>
          </Link>
          {/* 5L */}
          <Link href="/shop?size=5l" className="group rounded-2xl bg-surface-container-low border border-surface-variant py-8 flex flex-col items-center justify-center hover:bg-surface-container hover:shadow-md transition-all duration-300">
            <span className="material-symbols-outlined text-primary text-4xl mb-4 group-hover:scale-110 transition-transform" data-icon="inventory_2">inventory_2</span>
            <span className="font-title-md text-title-md text-on-surface">5 L</span>
          </Link>
        </div>
      </section>

      {/* Compact Why Dhenuh? */}
      <section className="w-full py-stack-lg bg-surface-container-lowest rounded-3xl px-8 mt-12 shadow-sm border border-surface-variant/50">
        <h3 className="font-display-lg text-display-lg text-on-surface mb-12 text-center">The Dhenuh Purity System</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center gap-6 bg-surface p-8 rounded-2xl border border-surface-variant/50 hover:shadow-md transition-shadow">
            <div className="w-20 h-20 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-4xl">eco</span>
            </div>
            <div>
              <h4 className="font-title-md text-title-md text-on-surface mb-3">100% Natural</h4>
              <p className="font-body-md text-on-surface-variant leading-relaxed">Sourced directly from grass-fed indigenous cows wandering freely, ensuring zero artificial additives or preservatives.</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-6 bg-surface p-8 rounded-2xl border border-surface-variant/50 hover:shadow-md transition-shadow">
            <div className="w-20 h-20 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-4xl">history_edu</span>
            </div>
            <div>
              <h4 className="font-title-md text-title-md text-on-surface mb-3">Traditional Bilona</h4>
              <p className="font-body-md text-on-surface-variant leading-relaxed">Carefully hand-churned using ancient Vedic methods before dawn to preserve maximum nutritional value and authentic aroma.</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-6 bg-surface p-8 rounded-2xl border border-surface-variant/50 hover:shadow-md transition-shadow">
            <div className="w-20 h-20 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-4xl">volunteer_activism</span>
            </div>
            <div>
              <h4 className="font-title-md text-title-md text-on-surface mb-3">Ethical Sourcing</h4>
              <p className="font-body-md text-on-surface-variant leading-relaxed">Empowering local farming communities while strictly maintaining ethical and cruelty-free practices in all our processes.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

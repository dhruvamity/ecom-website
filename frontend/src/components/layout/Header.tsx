"use client";
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { cartCount } = useCart();

  return (
    <header className="bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md docked full-width top-0 sticky z-50 border-b border-outline-variant/30">
      <div className="flex justify-between items-center px-margin-mobile h-20 w-full max-w-container-max mx-auto md:px-margin-desktop">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary dark:text-primary-fixed-dim italic md:font-headline-lg md:text-headline-lg">
          <Link href="/">Dhenuh</Link>
        </h1>
        <nav className="hidden md:flex items-center gap-8">
          <Link className="text-on-surface hover:text-primary transition-colors font-title-md text-[18px]" href="/">Home</Link>
          <Link className="text-on-surface hover:text-primary transition-colors font-title-md text-[18px]" href="/shop">Shop</Link>
          <Link className="text-on-surface hover:text-primary transition-colors font-title-md text-[18px]" href="/our-story">Our Story</Link>
          <Link className="text-on-surface hover:text-primary transition-colors font-title-md text-[18px]" href="/purity">Purity</Link>
        </nav>
        <div className="flex items-center gap-6">
          <button className="text-on-surface hover:text-primary transition-colors duration-200 hidden md:block">
            <span className="material-symbols-outlined text-2xl" data-icon="search">search</span>
          </button>
          <Link href="/account" className="text-on-surface hover:text-primary transition-colors duration-200 hidden md:block">
            <span className="material-symbols-outlined text-2xl" data-icon="person">person</span>
          </Link>
          <Link href="/cart" className="text-primary dark:text-primary-fixed-dim hover:text-primary transition-colors duration-200 relative">
            <span className="material-symbols-outlined text-2xl" data-icon="shopping_bag">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-error text-on-error w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}

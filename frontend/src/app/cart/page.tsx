"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();
  
  const tax = cartTotal * 0.05; // 5% GST for Ghee
  const total = cartTotal + tax;

  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg pb-[100px] md:pb-stack-lg">
      <div className="mb-stack-md">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-background">Your Cart</h1>
        <p className="font-body-md text-body-md text-on-surface-variant mt-2">Sacred nourishment, ready for checkout.</p>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-gutter items-start">
        {/* Cart Items List */}
        <div className="w-full lg:w-2/3 flex flex-col gap-base">
          {cartItems.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-xl p-8 text-center ambient-shadow">
              <p className="text-on-surface-variant mb-4">Your cart is empty.</p>
              <Link href="/" className="inline-block bg-primary text-on-primary px-6 py-2 rounded-lg hover:bg-primary-container transition-colors">
                Continue Shopping
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={`${item.id}-${item.variant}`} className="bg-surface-container-lowest rounded-xl p-4 ambient-shadow flex gap-4 items-center relative overflow-hidden transition-all duration-300 hover:scale-[1.01]">
                <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-surface-container-low">
                  <img alt={item.name} className="w-full h-full object-cover mix-blend-multiply" src={item.image} />
                </div>
                <div className="flex-grow flex flex-col justify-between h-full py-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-title-md text-title-md text-on-surface">{item.name}</h3>
                      <button 
                        onClick={() => removeFromCart(item.id, item.variant)}
                        aria-label="Remove item" 
                        className="text-outline hover:text-error transition-colors p-1"
                      >
                        <span className="material-symbols-outlined" data-icon="close">close</span>
                      </button>
                    </div>
                    <span className="inline-block mt-1 bg-tertiary/10 text-tertiary font-label-sm text-label-sm px-2 py-0.5 rounded-full">
                      {item.variant}
                    </span>
                  </div>
                  <div className="flex justify-between items-end mt-4">
                    <div className="flex items-center bg-surface-container-high rounded-full h-8 px-2 border border-outline-variant/30">
                      <button 
                        onClick={() => updateQuantity(item.id, item.variant, item.quantity - 1)}
                        aria-label="Decrease quantity" 
                        className="w-6 h-6 flex items-center justify-center text-secondary hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm" data-icon="remove">remove</span>
                      </button>
                      <span className="w-8 text-center font-title-md text-title-md text-on-surface text-sm">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.variant, item.quantity + 1)}
                        aria-label="Increase quantity" 
                        className="w-6 h-6 flex items-center justify-center text-secondary hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
                      </button>
                    </div>
                    <div className="font-title-md text-title-md text-primary">${(item.price * item.quantity).toFixed(2)}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-1/3 bg-surface-container-lowest rounded-xl p-6 ambient-shadow sticky top-24">
          <h2 className="font-title-md text-title-md text-on-surface mb-6 border-b border-outline-variant pb-4">Order Summary</h2>
          <div className="space-y-4 mb-6 text-on-surface-variant font-body-md text-body-md">
            <div className="flex justify-between">
              <span>Subtotal ({cartCount} items)</span>
              <span className="font-title-md text-title-md text-on-surface text-base">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-title-md text-title-md text-on-surface text-base">Calculated at next step</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span className="font-title-md text-title-md text-on-surface text-base">${tax.toFixed(2)}</span>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="font-title-md text-title-md text-on-surface">Total</span>
              <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="mb-6">
            <div className="flex rounded-lg overflow-hidden border border-outline-variant focus-within:border-primary transition-colors bg-surface-container-low">
              <input className="w-full bg-transparent border-none focus:ring-0 text-on-surface font-body-md text-body-md py-3 px-4 placeholder:text-outline" placeholder="Promo code" type="text" />
              <button className="bg-surface-variant text-on-surface-variant font-label-sm text-label-sm px-4 hover:bg-surface-container-highest transition-colors">Apply</button>
            </div>
          </div>
          
          <Link href="/checkout" className="w-full block text-center bg-primary text-on-primary font-label-sm text-label-sm py-4 rounded-lg hover:scale-[1.02] transition-transform shadow-md">
            Proceed to Checkout
          </Link>
          <div className="mt-4 flex items-center justify-center gap-2 text-outline font-label-sm text-label-sm">
            <span className="material-symbols-outlined text-sm" data-icon="lock">lock</span>
            Secure Checkout
          </div>
        </div>
      </div>
    </main>
  );
}

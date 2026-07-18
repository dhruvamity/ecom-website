"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <main className="max-w-[800px] mx-auto px-margin-mobile md:px-margin-desktop py-[100px] text-center flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8">
        <span className="material-symbols-outlined text-primary text-5xl">check_circle</span>
      </div>
      
      <h1 className="font-display-lg text-display-lg text-primary mb-4">Order Successful!</h1>
      <p className="font-body-lg text-on-surface-variant max-w-md mb-2">
        Thank you for choosing Dhenuh Cow Ghee. Your order has been placed successfully and is being processed.
      </p>
      
      {orderId && (
        <div className="font-body-md text-on-surface bg-surface-variant/30 px-6 py-3 rounded-lg mb-8 border border-outline-variant inline-block">
          Order ID: <span className="font-bold font-mono">{orderId}</span>
        </div>
      )}
      
      <div className="mt-8 pt-8 border-t border-outline-variant w-full max-w-md">
        <Link href="/" className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-sm text-label-sm uppercase tracking-wider hover:bg-primary-container hover:text-on-primary-container transition-all shadow-md active:scale-95 inline-block w-full">
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}

"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { createOrder } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const router = useRouter();
  const { data: session } = useSession();
  
  const [step, setStep] = useState<"shipping" | "payment">("shipping");
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    phone: "",
  });
  
  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.fullName && formData.address && formData.phone) {
      setStep("payment");
    } else {
      alert("Please fill in required fields.");
    }
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const orderPayload = {
        userId: (session?.user as any)?.id,
        items: cartItems.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        shippingAddress: formData
      };
      
      const token = (session as any)?.accessToken;
      // 1. Create order on our backend, which generates Razorpay order ID
      const res = await createOrder(orderPayload, token);
      
      if (!res.razorpayOrderId) {
        // Fallback to simulation if Razorpay keys aren't configured
        await new Promise(resolve => setTimeout(resolve, 1500));
        clearCart();
        router.push(`/order-success?orderId=${res.id}`);
        return;
      }

      // 2. Load Razorpay script dynamically
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => {
        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'dummy_key', // Enter the Key ID generated from the Dashboard
          amount: Math.round(cartTotal * 100),
          currency: "INR",
          name: "Dhenuh Cow Ghee",
          description: "Test Transaction",
          image: "https://example.com/your_logo",
          order_id: res.razorpayOrderId, 
          handler: function (response: any) {
            // Success handler
            clearCart();
            router.push(`/order-success?orderId=${res.id}&paymentId=${response.razorpay_payment_id}`);
          },
          prefill: {
            name: formData.fullName,
            email: session?.user?.email || "test@example.com",
            contact: formData.phone
          },
          theme: {
            color: "#d4a017"
          }
        };
        const rzp1 = new (window as any).Razorpay(options);
        rzp1.on('payment.failed', function (response: any){
          alert(response.error.description);
          setIsProcessing(false);
        });
        rzp1.open();
      };
      document.body.appendChild(script);

    } catch (error) {
      console.error(error);
      alert("Payment failed");
      setIsProcessing(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <main className="max-w-[800px] mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg text-center">
        <h1 className="text-headline-md text-primary mb-4">Your cart is empty</h1>
        <button onClick={() => router.push('/')} className="bg-primary text-on-primary px-6 py-2 rounded-full">Go back home</button>
      </main>
    );
  }

  return (
    <main className="max-w-[800px] mx-auto px-margin-mobile md:px-margin-desktop py-stack-md pb-stack-lg">
      <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary mb-stack-md text-center">Secure Checkout</h1>
      
      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-stack-lg px-4 relative">
        <div className="absolute left-0 top-1/2 w-full h-[2px] bg-surface-container-highest -z-10 -translate-y-1/2"></div>
        <div className={`absolute left-0 top-1/2 h-[2px] bg-primary -z-10 -translate-y-1/2 transition-all duration-300 ${step === 'shipping' ? 'w-1/3' : 'w-full'}`}></div>
        
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-sm text-label-sm shadow-md">1</div>
          <span className="font-label-sm text-label-sm text-primary">Shipping</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-label-sm text-label-sm transition-colors ${step === 'payment' ? 'bg-primary text-on-primary shadow-md' : 'bg-surface-container-high border-2 border-outline-variant text-on-surface-variant'}`}>2</div>
          <span className={`font-label-sm text-label-sm ${step === 'payment' ? 'text-primary' : 'text-on-surface-variant'}`}>Payment</span>
        </div>
      </div>
      
      <div className="flex flex-col gap-stack-md">
        
        {step === "shipping" && (
          <section className="bg-surface-container-lowest rounded-xl shadow-[0_8px_30px_rgba(119,87,77,0.08)] p-gutter border border-surface-container-high overflow-hidden relative animate-in fade-in slide-in-from-bottom-4">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
            <h2 className="font-title-md text-title-md text-secondary mb-stack-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">location_on</span>
              Shipping Address
            </h2>
            <form onSubmit={handleShippingSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-1 md:col-span-2">
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Full Name</label>
                <input required name="fullName" value={formData.fullName} onChange={handleInputChange} className="w-full bg-surface-container-low border-b border-outline focus:border-primary focus:ring-0 px-3 py-2 text-on-surface bg-transparent transition-colors" placeholder="e.g. Aditi Sharma" type="text" />
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Street Address</label>
                <input required name="address" value={formData.address} onChange={handleInputChange} className="w-full bg-surface-container-low border-b border-outline focus:border-primary focus:ring-0 px-3 py-2 text-on-surface bg-transparent transition-colors" placeholder="House No., Street Name" type="text" />
              </div>
              <div className="col-span-1">
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">City</label>
                <input required name="city" value={formData.city} onChange={handleInputChange} className="w-full bg-surface-container-low border-b border-outline focus:border-primary focus:ring-0 px-3 py-2 text-on-surface bg-transparent transition-colors" placeholder="City" type="text" />
              </div>
              <div className="col-span-1">
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">ZIP / Postal Code</label>
                <input required name="postalCode" value={formData.postalCode} onChange={handleInputChange} className="w-full bg-surface-container-low border-b border-outline focus:border-primary focus:ring-0 px-3 py-2 text-on-surface bg-transparent transition-colors" placeholder="ZIP Code" type="text" />
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Mobile Number</label>
                <input required name="phone" value={formData.phone} onChange={handleInputChange} className="w-full bg-surface-container-low border-b border-outline focus:border-primary focus:ring-0 px-3 py-2 text-on-surface bg-transparent transition-colors" placeholder="+91" type="tel" />
              </div>
              <div className="col-span-1 md:col-span-2 mt-4 flex justify-end">
                <button type="submit" className="bg-primary text-on-primary font-label-sm text-label-sm py-3 px-6 rounded-full hover:bg-surface-tint transition-all active:scale-95 shadow-md">
                  Continue to Payment
                </button>
              </div>
            </form>
          </section>
        )}

        {step === "payment" && (
          <section className="bg-surface-container-lowest rounded-xl shadow-[0_8px_30px_rgba(119,87,77,0.08)] p-gutter border border-surface-container-high overflow-hidden relative animate-in fade-in slide-in-from-bottom-4">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-title-md text-title-md text-secondary flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">payments</span>
                Payment
              </h2>
              <button onClick={() => setStep("shipping")} className="text-primary text-sm hover:underline">Edit Shipping</button>
            </div>
            
            <div className="bg-surface-container-low border-2 border-primary/20 rounded-xl p-6 text-center">
              <span className="material-symbols-outlined text-primary text-5xl mb-4">account_balance_wallet</span>
              <h3 className="text-title-lg text-on-surface mb-2">Pay via Razorpay</h3>
              <p className="text-on-surface-variant mb-6 text-sm">You will be redirected to the secure Razorpay portal to complete your purchase of ₹{cartTotal.toFixed(2)}.</p>
              <button 
                onClick={handlePayment} 
                disabled={isProcessing}
                className="w-full max-w-xs mx-auto bg-[#3395FF] text-white font-title-md py-4 rounded-xl shadow-lg hover:bg-[#2084f0] transition-colors active:scale-95 flex justify-center items-center gap-2"
              >
                {isProcessing ? 'Processing...' : `Pay ₹${cartTotal.toFixed(2)}`}
              </button>
            </div>
          </section>
        )}

        {/* Order Summary Sidebar/Section */}
        <section className="mt-stack-sm bg-surface-container rounded-xl p-gutter shadow-sm border border-outline-variant/20">
          <h3 className="font-title-md text-title-md text-primary mb-4 border-b border-outline-variant pb-2">Order Summary</h3>
          <div className="flex flex-col gap-4 mb-4 max-h-[300px] overflow-y-auto">
            {cartItems.map(item => (
              <div key={`${item.id}-${item.variant}`} className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-surface-container-highest overflow-hidden relative border border-outline-variant/30">
                  <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
                </div>
                <div className="flex-1">
                  <div className="font-body-md text-body-md font-medium text-on-surface">{item.name}</div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant">{item.variant} • Qty {item.quantity}</div>
                </div>
                <div className="font-title-md text-title-md text-primary">₹{(item.price * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>
          
          <div className="space-y-2 border-t border-outline-variant/50 pt-4 mt-4">
            <div className="flex justify-between font-body-md text-body-md text-on-surface-variant">
              <span>Subtotal</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-body-md text-body-md text-on-surface-variant">
              <span>Shipping</span>
              <span className="text-tertiary">Free</span>
            </div>
          </div>
          <div className="flex justify-between font-title-md text-title-md text-on-surface mt-4 pt-4 border-t border-outline-variant font-bold">
            <span>Total</span>
            <span>₹{cartTotal.toFixed(2)}</span>
          </div>
        </section>
      </div>
    </main>
  );
}

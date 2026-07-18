export default function Page() {
  return (
<main className="flex-1 w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-md md:py-stack-lg flex flex-col lg:flex-row gap-gutter">
{/* Left Column: Payment Methods */}
<section className="w-full lg:w-2/3 flex flex-col gap-stack-md">
<div className="flex flex-col gap-2">
<h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary">Payment</h1>
<p className="font-body-md text-body-md text-on-surface-variant">All transactions are secure and encrypted.</p>
</div>
{/* Payment Options Accordion */}
<div className="flex flex-col gap-4">
{/* UPI Option */}
<label className="relative cursor-pointer group">
<input defaultChecked className="peer sr-only" name="payment_method"  type="radio" value="upi"/>
<div className="w-full p-4 rounded-xl border border-outline-variant bg-surface-container-lowest transition-all duration-300">
<div className="flex items-center justify-between w-full">
<div className="flex items-center gap-4">
<div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center">
<div className="w-3 h-3 rounded-full radio-inner transition-colors"></div>
</div>
<span className="material-symbols-outlined text-secondary">qr_code_scanner</span>
<span className="font-title-md text-title-md text-on-surface">UPI (GPay, PhonePe, Paytm)</span>
</div>
</div>
{/* Expanded Content */}
<div className="mt-4 pt-4 border-t border-outline-variant flex flex-col gap-4 transition-all overflow-hidden block" id="details-upi">
<div className="bg-surface-container-low p-4 rounded-lg flex flex-col items-center justify-center text-center border border-outline-variant/50">
<span className="material-symbols-outlined text-display-lg text-primary mb-2">qr_code_2</span>
<p className="font-body-md text-body-md text-on-surface-variant">A payment request will be sent to your UPI app. Please complete the payment to confirm your order.</p>
<div className="mt-4 w-full">
<input className="w-full bg-surface border-b-2 border-outline-variant focus:border-primary focus:outline-none py-2 text-on-surface font-body-md text-body-md placeholder-on-surface-variant/60 transition-colors" placeholder="Enter UPI ID (e.g., name@okhdfcbank)" type="text"/>
</div>
</div>
</div>
</div>
</label>
{/* Credit/Debit Card Option */}
<label className="relative cursor-pointer group">
<input className="peer sr-only" name="payment_method"  type="radio" value="card"/>
<div className="w-full p-4 rounded-xl border border-outline-variant bg-surface-container-lowest transition-all duration-300">
<div className="flex items-center justify-between w-full">
<div className="flex items-center gap-4">
<div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center">
<div className="w-3 h-3 rounded-full radio-inner transition-colors"></div>
</div>
<span className="material-symbols-outlined text-secondary">credit_card</span>
<span className="font-title-md text-title-md text-on-surface">Credit / Debit Card</span>
</div>
<div className="flex gap-1 text-outline">
{/* Card brand icons as simple spans or images in real world */}
<span className="font-label-sm text-label-sm uppercase">Visa</span>
<span className="font-label-sm text-label-sm uppercase">MC</span>
</div>
</div>
{/* Expanded Content */}
<div className="mt-4 pt-4 border-t border-outline-variant flex flex-col gap-6 transition-all overflow-hidden hidden" id="details-card">
<div className="relative w-full">
<input className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary focus:outline-none py-3 pl-0 pr-10 text-on-surface font-body-md text-body-md placeholder-on-surface-variant/60 transition-colors" placeholder="Card Number" type="text"/>
<span className="material-symbols-outlined absolute right-2 top-3 text-outline">credit_card</span>
</div>
<div className="flex gap-4">
<div className="w-1/2">
<input className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary focus:outline-none py-3 pl-0 text-on-surface font-body-md text-body-md placeholder-on-surface-variant/60 transition-colors" placeholder="MM / YY" type="text"/>
</div>
<div className="w-1/2 relative">
<input className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary focus:outline-none py-3 pl-0 pr-10 text-on-surface font-body-md text-body-md placeholder-on-surface-variant/60 transition-colors" maxLength={4} placeholder="CVV" type="password"/>
<span className="material-symbols-outlined absolute right-2 top-3 text-outline">info</span>
</div>
</div>
<div className="w-full">
<input className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary focus:outline-none py-3 pl-0 text-on-surface font-body-md text-body-md placeholder-on-surface-variant/60 transition-colors" placeholder="Name on Card" type="text"/>
</div>
</div>
</div>
</label>
{/* Net Banking Option */}
<label className="relative cursor-pointer group">
<input className="peer sr-only" name="payment_method"  type="radio" value="netbanking"/>
<div className="w-full p-4 rounded-xl border border-outline-variant bg-surface-container-lowest transition-all duration-300">
<div className="flex items-center justify-between w-full">
<div className="flex items-center gap-4">
<div className="w-5 h-5 rounded-full border border-outline flex items-center justify-center">
<div className="w-3 h-3 rounded-full radio-inner transition-colors"></div>
</div>
<span className="material-symbols-outlined text-secondary">account_balance</span>
<span className="font-title-md text-title-md text-on-surface">Net Banking</span>
</div>
</div>
{/* Expanded Content */}
<div className="mt-4 pt-4 border-t border-outline-variant flex flex-col gap-4 transition-all overflow-hidden hidden" id="details-netbanking">
<p className="font-body-md text-body-md text-on-surface-variant">You will be redirected to your bank's secure portal to complete the payment.</p>
<select className="w-full bg-surface border-b border-outline-variant focus:border-primary focus:outline-none py-3 text-on-surface font-body-md text-body-md cursor-pointer appearance-none">
<option disabled defaultValue="default" value="">Select your bank</option>
<option value="sbi">State Bank of India</option>
<option value="hdfc">HDFC Bank</option>
<option value="icici">ICICI Bank</option>
<option value="axis">Axis Bank</option>
<option value="kotak">Kotak Mahindra Bank</option>
</select>
</div>
</div>
</label>
</div>
</section>
{/* Right Column: Order Summary */}
<aside className="w-full lg:w-1/3 flex flex-col gap-stack-sm mt-8 lg:mt-0">
<div className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_8px_30px_rgba(119,87,77,0.08)] border border-outline-variant/30 flex flex-col gap-6 sticky top-24">
<h2 className="font-title-md text-title-md text-on-surface border-b border-outline-variant pb-4">Order Summary</h2>
{/* Product Items */}
<div className="flex flex-col gap-4">
<div className="flex items-start gap-4">
<div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container-high border border-outline-variant flex-shrink-0 relative">
<div className="w-full h-full bg-cover bg-center" data-alt="A jar of pure Dhenuh A2 cow ghee on a rustic wooden table with soft morning lighting, modern organic e-commerce aesthetic, premium natural textures." style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDB1ER94v59ofofiV632gBj8jhNbI790J6rhLsRPDLE85DeJIAyxTbt3rh3gdDS0Oxaehj_qMRObemfjhdcXhCATwuNQIPwUAYtp6LHYNGALQqAY-CUnPBgl7OJqA1PTmkXZQqlT8Tec6VZj1Ht25R3RTViIhXn65Wgw9YKi_9hlS9083tlopFi1sljtanzTODPfz9QGHJ4Gb-rAvIeE2GOIi8seS9cSwo8sjJi2041IrxwJjMdjz0xWg')" }}></div>
<span className="absolute -top-2 -right-2 bg-secondary text-on-secondary font-label-sm text-label-sm w-5 h-5 flex items-center justify-center rounded-full text-[10px]">2</span>
</div>
<div className="flex flex-col flex-1">
<span className="font-body-md text-body-md font-medium text-on-surface">Pure Cow Ghee</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">500ml Glass Jar</span>
</div>
<span className="font-title-md text-title-md text-primary">₹1,250</span>
</div>
</div>
{/* Calculation Lines */}
<div className="flex flex-col gap-3 pt-4 border-t border-outline-variant border-dashed">
<div className="flex justify-between items-center text-on-surface-variant font-body-md text-body-md">
<span>Subtotal</span>
<span>₹2,500</span>
</div>
<div className="flex justify-between items-center text-on-surface-variant font-body-md text-body-md">
<span>Shipping</span>
<span className="text-tertiary">Free</span>
</div>
<div className="flex justify-between items-center text-on-surface-variant font-body-md text-body-md">
<span>Taxes</span>
<span>₹125</span>
</div>
</div>
{/* Total */}
<div className="flex justify-between items-center pt-4 border-t border-outline-variant">
<span className="font-title-md text-title-md text-on-surface font-bold">Total</span>
<span className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-bold">₹2,625</span>
</div>
{/* Action Button */}
<button className="w-full bg-primary hover:bg-primary-container hover:text-on-primary-container text-on-primary py-4 rounded-full font-title-md text-title-md flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg mt-4 group">
<span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">lock</span>
                    Pay Now
                </button>
<p className="text-center font-label-sm text-label-sm text-on-surface-variant mt-2 flex items-center justify-center gap-1">
<span className="material-symbols-outlined text-[14px]">shield</span>
                    Your payment information is processed securely.
                </p>
</div>
</aside>
</main>
  );
}

export default function Page() {
  return (
<main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-md md:py-stack-lg">
{/* Page Header */}
<div className="mb-stack-md md:mb-stack-lg">
<h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-2">My Orders</h1>
<p className="font-body-md text-body-md text-on-surface-variant">Track your recent purchases and view your order history.</p>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
{/* Left Column: Active Tracking & Order List */}
<div className="lg:col-span-8 flex flex-col gap-stack-md">
{/* Active Order Tracking (Bento/Glassmorphism inspired) */}
<section className="bg-surface-container-lowest rounded-xl shadow-[0_4px_24px_rgba(121,89,0,0.05)] p-stack-md border border-surface-variant relative overflow-hidden">
{/* Subtle background decoration */}
<div className="absolute top-0 right-0 w-64 h-64 bg-primary-fixed opacity-10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
<div className="flex justify-between items-start mb-6 relative z-10">
<div>
<div className="flex items-center gap-2 mb-1">
<span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full font-label-sm text-label-sm uppercase tracking-wider">In Transit</span>
</div>
<h2 className="font-title-md text-title-md text-primary">Order #DH-9942</h2>
<p className="font-body-sm text-on-surface-variant text-sm mt-1">Expected Delivery: Oct 28, 2024</p>
</div>
<a className="text-primary font-label-sm text-label-sm uppercase tracking-widest flex items-center gap-1 hover:text-on-primary-container transition-colors group" href="#">
<span className="material-symbols-outlined text-sm">receipt_long</span>
<span className="border-b border-transparent group-hover:border-primary transition-colors">Download Invoice</span>
</a>
</div>
{/* Visual Tracking Timeline */}
<div className="relative pt-8 pb-4 z-10">
{/* Progress Line Background */}
<div className="absolute top-10 left-6 right-6 h-1 bg-surface-variant rounded-full"></div>
{/* Progress Line Fill */}
<div className="absolute top-10 left-6 w-1/2 h-1 bg-primary rounded-full"></div>
<div className="flex justify-between relative">
{/* Step 1: Confirmed */}
<div className="flex flex-col items-center gap-2 w-24 text-center">
<div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-md z-10">
<span className="material-symbols-outlined text-on-primary text-sm icon-fill">check</span>
</div>
<span className="font-label-sm text-label-sm text-primary">Confirmed</span>
<span className="text-[10px] text-on-surface-variant">Oct 24</span>
</div>
{/* Step 2: Processing */}
<div className="flex flex-col items-center gap-2 w-24 text-center">
<div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-md z-10">
<span className="material-symbols-outlined text-on-primary text-sm icon-fill">inventory_2</span>
</div>
<span className="font-label-sm text-label-sm text-primary">Processing</span>
<span className="text-[10px] text-on-surface-variant">Oct 25</span>
</div>
{/* Step 3: Shipped (Current) */}
<div className="flex flex-col items-center gap-2 w-24 text-center">
<div className="w-6 h-6 rounded-full bg-primary-container flex items-center justify-center shadow-[0_0_0_4px_rgba(212,160,23,0.2)] z-10 animate-pulse">
<span className="material-symbols-outlined text-on-primary-container text-sm">local_shipping</span>
</div>
<span className="font-label-sm text-label-sm text-primary font-bold">Shipped</span>
<span className="text-[10px] text-on-surface-variant">Oct 26</span>
</div>
{/* Step 4: Delivered */}
<div className="flex flex-col items-center gap-2 w-24 text-center">
<div className="w-6 h-6 rounded-full bg-surface-variant flex items-center justify-center z-10">
<span className="material-symbols-outlined text-on-surface-variant text-sm">home</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant">Delivered</span>
<span className="text-[10px] text-on-surface-variant opacity-0">TBD</span>
</div>
</div>
</div>
{/* Items in active order */}
<div className="mt-6 pt-6 border-t border-surface-variant z-10 relative">
<div className="flex items-center gap-4">
<div className="w-16 h-16 rounded bg-surface-container-low overflow-hidden shadow-inner shrink-0">
<img className="w-full h-full object-cover" data-alt="A small, elegant glass jar of A2 Vedic Cow Ghee on a clean, light cream surface. Warm, soft lighting highlighting the golden color of the ghee. Minimalist, premium organic wellness product aesthetic. High quality e-commerce photography." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhNKGUICl6TJMaEbtuMufSQOQpjr_1aYQVSMNbTamxRVv3q5q_Jm8BIP3V3KheX0_Ousz06q8ItqdxgNiPv9qNTxQ3rJrAS6eL0Ev1k00cO9aHpx-fuL8En5Nhk3QdvaoBRu1udvMfsePWe5PXrS9G-bxalNGyPn_OKfrTc7pm3WYiKJlKjYKfLRimVXl1bl_HeWzSu_GVZ6R1lULxqMPycx9RiJGpv0hTmpcB9u-6bcAV7dSy5EO_Mg"/>
</div>
<div className="flex-grow">
<h4 className="font-title-md text-title-md text-on-background text-base">A2 Vedic Ghee</h4>
<p className="font-body-md text-body-md text-on-surface-variant text-sm">500ml • Glass Jar</p>
</div>
<div className="text-right">
<p className="font-title-md text-title-md text-primary text-base">₹1,450</p>
<p className="font-body-md text-body-md text-on-surface-variant text-sm">Qty: 2</p>
</div>
</div>
</div>
</section>
{/* Past Orders List */}
<h3 className="font-title-md text-title-md text-on-background mt-4 mb-2">Past Orders</h3>
<div className="flex flex-col gap-4">
{/* Past Order Item 1 */}
<div className="bg-surface-container-lowest rounded-lg p-4 border border-outline-variant shadow-[0_2px_8px_rgba(121,89,0,0.03)] hover:shadow-[0_4px_12px_rgba(121,89,0,0.08)] transition-shadow duration-300">
<div className="flex flex-wrap justify-between items-center gap-4 mb-4">
<div>
<span className="font-label-sm text-label-sm text-tertiary uppercase tracking-wider bg-tertiary-fixed-dim px-2 py-0.5 rounded mr-2">Delivered</span>
<span className="font-body-md text-body-md text-on-surface-variant text-sm">Sep 15, 2024</span>
</div>
<div className="flex items-center gap-3">
<span className="font-title-md text-title-md text-on-background text-sm">#DH-8821</span>
<a className="text-primary hover:text-primary-container transition-colors" href="#" title="Download Invoice">
<span className="material-symbols-outlined text-lg">download</span>
</a>
</div>
</div>
<div className="flex justify-between items-center gap-4">
<div className="flex items-center gap-3">
<div className="w-12 h-12 rounded bg-surface-container-low overflow-hidden">
<img className="w-full h-full object-cover" data-alt="A traditional brass container filled with golden pure cow ghee. The setting is rustic yet sophisticated, with soft natural light streaming across a wooden table. Premium, traditional Indian culinary aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBY8onNfcU1_-Ik7ffieyJnTIS9unB1NOdaPqSfgKE04oi55kaHSxZloX_lZRTmiEeaG93HR7Wp6tgaPvn6Wia5n9tOu0EYgoZT76mAjdZXMWSdGSB2QbbI4qD2IOSPN5pGsTtj6bL2iHZ5sKLF_wRDL9o31JMcivmiRwByUtEnUu5_4YTjCFT6hArufxDRJjjt1Ai2Cnru-Zhpb5V14qR5U-xaeHWo2n05SOo9M6J-uGxTcxGnz9pc9g"/>
</div>
<div>
<h4 className="font-body-md text-body-md text-on-background font-medium">Pure Cow Ghee</h4>
<p className="font-label-sm text-label-sm text-on-surface-variant">1 Litre</p>
</div>
</div>
<div className="flex items-center gap-4">
<span className="font-title-md text-title-md text-primary">₹2,200</span>
<button className="bg-primary text-on-primary px-4 py-2 rounded font-label-sm text-label-sm uppercase tracking-wider hover:bg-primary-container hover:text-on-primary-container transition-colors duration-200">
                                    Reorder
                                </button>
</div>
</div>
</div>
{/* Past Order Item 2 */}
<div className="bg-surface-container-lowest rounded-lg p-4 border border-outline-variant shadow-[0_2px_8px_rgba(121,89,0,0.03)] hover:shadow-[0_4px_12px_rgba(121,89,0,0.08)] transition-shadow duration-300">
<div className="flex flex-wrap justify-between items-center gap-4 mb-4">
<div>
<span className="font-label-sm text-label-sm text-tertiary uppercase tracking-wider bg-tertiary-fixed-dim px-2 py-0.5 rounded mr-2">Delivered</span>
<span className="font-body-md text-body-md text-on-surface-variant text-sm">Jul 02, 2024</span>
</div>
<div className="flex items-center gap-3">
<span className="font-title-md text-title-md text-on-background text-sm">#DH-7455</span>
<a className="text-primary hover:text-primary-container transition-colors" href="#" title="Download Invoice">
<span className="material-symbols-outlined text-lg">download</span>
</a>
</div>
</div>
<div className="flex justify-between items-center gap-4">
<div className="flex items-center gap-3">
<div className="w-12 h-12 rounded bg-surface-container-low overflow-hidden">
<img className="w-full h-full object-cover" data-alt="A small, elegant glass jar of A2 Vedic Cow Ghee on a clean, light cream surface. Warm, soft lighting highlighting the golden color of the ghee. Minimalist, premium organic wellness product aesthetic. High quality e-commerce photography." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPnnIQp4VjdVOILi5t4yJqkaHaGHV2Ta9GaFnPQf2tHIiW6pgJvWlCX4_OD79qY62a9mHtWFOyPmhRLele_YHe9c1IeFc39ZCrADEuNWn2039CSUu9GTmcgZI1QvDkBozLNy9JgdqEeJOhXeSslGtIS4uehHdQ0n1d_ePCqDzbyVqnshT-nY_DmjnV9d7R1lGQKTc_LvQ83ICNjwmS2AjSvcDBrHaGvWmE16tAVSFtI_afk7pqpeK4kw"/>
</div>
<div>
<h4 className="font-body-md text-body-md text-on-background font-medium">A2 Vedic Ghee</h4>
<p className="font-label-sm text-label-sm text-on-surface-variant">500ml</p>
</div>
</div>
<div className="flex items-center gap-4">
<span className="font-title-md text-title-md text-primary">₹1,450</span>
<button className="bg-primary text-on-primary px-4 py-2 rounded font-label-sm text-label-sm uppercase tracking-wider hover:bg-primary-container hover:text-on-primary-container transition-colors duration-200">
                                    Reorder
                                </button>
</div>
</div>
</div>
</div>
</div>
{/* Right Column: Support & Info */}
<div className="lg:col-span-4 flex flex-col gap-stack-md mt-stack-md lg:mt-0">
{/* Support Card */}
<div className="bg-surface-container-low rounded-xl p-6 border border-surface-variant">
<div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center mb-4">
<span className="material-symbols-outlined text-on-primary-container icon-fill">support_agent</span>
</div>
<h3 className="font-title-md text-title-md text-on-background mb-2">Need Help with an Order?</h3>
<p className="font-body-md text-body-md text-on-surface-variant text-sm mb-4">Our traditional support team is here to assist you with tracking, returns, or any inquiries about your sacred nourishment.</p>
<button className="w-full border border-primary text-primary px-4 py-2 rounded font-label-sm text-label-sm uppercase tracking-wider hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors duration-200">
                        Contact Support
                    </button>
</div>
</div>
</div>
</main>
  );
}

export default function Page() {
  return (
<main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-md grid grid-cols-1 md:grid-cols-12 gap-gutter">
{/* Back action */}
<div className="col-span-1 md:col-span-12 mb-stack-sm">
<button className="flex items-center text-on-surface-variant hover:text-primary transition-colors font-label-sm text-label-sm gap-2">
<span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Back to Profile
            </button>
</div>
{/* Page Header */}
<div className="col-span-1 md:col-span-12 mb-stack-lg">
<h1 className="font-display-lg text-display-lg text-primary mb-2">Saved Addresses &amp; Settings</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">Manage your delivery locations and secure your account with the Dhenuh Purity System.</p>
</div>
{/* Addresses Section (Bento layout style) */}
<section className="col-span-1 md:col-span-7 space-y-stack-md">
<div className="flex justify-between items-center mb-stack-sm border-b border-outline-variant pb-2">
<h2 className="font-title-md text-title-md text-on-surface">Saved Addresses</h2>
<button className="bg-primary text-primary-fixed rounded-full px-4 py-2 font-label-sm text-label-sm flex items-center gap-2 hover:bg-surface-tint transition-all scale-100 hover:scale-105 shadow-sm">
<span className="material-symbols-outlined text-[18px]">add</span> Add New Address
                </button>
</div>
<div className="grid grid-cols-1 gap-4">
{/* Address Card 1 (Default) */}
<div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_4px_24px_rgba(119,87,77,0.08)] relative border border-outline-variant/30 overflow-hidden">
{/* Default Badge */}
<div className="absolute top-0 right-0 bg-tertiary text-on-tertiary px-3 py-1 rounded-bl-xl font-label-sm text-label-sm flex items-center gap-1 shadow-sm">
<span className="material-symbols-outlined text-[14px]" data-weight="fill">verified</span> Default
                    </div>
<div className="flex items-start justify-between mb-4 mt-2">
<div>
<h3 className="font-title-md text-title-md text-on-surface mb-1 flex items-center gap-2">
                                Home <span className="material-symbols-outlined text-outline text-[18px]">home</span>
</h3>
<p className="font-body-md text-body-md text-on-surface-variant font-medium">Aarav Sharma</p>
</div>
</div>
<address className="font-body-md text-body-md text-on-surface-variant not-italic mb-4">
                        12, Heritage Enclave, Ground Floor<br/>
                        Opp. Vedic Center, Indiranagar<br/>
                        Bengaluru, Karnataka 560038<br/>
                        India
                    </address>
<div className="flex items-center gap-4 mt-4 pt-4 border-t border-outline-variant/20">
<button className="text-secondary font-label-sm text-label-sm hover:text-primary transition-colors flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">edit</span> Edit
                        </button>
<button className="text-error font-label-sm text-label-sm hover:text-on-error-container transition-colors flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">delete</span> Delete
                        </button>
</div>
</div>
{/* Address Card 2 */}
<div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_4px_24px_rgba(119,87,77,0.04)] relative border border-outline-variant/20 overflow-hidden transition-all hover:shadow-[0_4px_24px_rgba(119,87,77,0.1)]">
<div className="flex items-start justify-between mb-4">
<div>
<h3 className="font-title-md text-title-md text-on-surface mb-1 flex items-center gap-2">
                                Office <span className="material-symbols-outlined text-outline text-[18px]">work</span>
</h3>
<p className="font-body-md text-body-md text-on-surface-variant font-medium">Aarav Sharma</p>
</div>
<label className="flex items-center cursor-pointer gap-2">
<span className="font-label-sm text-label-sm text-on-surface-variant">Set Default</span>
<div className="relative">
<input className="sr-only" type="checkbox"/>
<div className="block bg-surface-variant w-10 h-6 rounded-full"></div>
<div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition"></div>
</div>
</label>
</div>
<address className="font-body-md text-body-md text-on-surface-variant not-italic mb-4">
                        Tech Park Tower B, 4th Floor<br/>
                        Whitefield Main Road<br/>
                        Bengaluru, Karnataka 560066<br/>
                        India
                    </address>
<div className="flex items-center gap-4 mt-4 pt-4 border-t border-outline-variant/20">
<button className="text-secondary font-label-sm text-label-sm hover:text-primary transition-colors flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">edit</span> Edit
                        </button>
<button className="text-error font-label-sm text-label-sm hover:text-on-error-container transition-colors flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">delete</span> Delete
                        </button>
</div>
</div>
</div>
</section>
{/* Account Settings Section (Glassmorphism & Clean Forms) */}
<section className="col-span-1 md:col-span-5 md:pl-gutter">
<div className="bg-surface-container-low rounded-2xl p-6 md:p-8 sticky top-24 shadow-sm border border-surface-variant">
<div className="flex items-center gap-3 mb-6 border-b border-outline-variant pb-4">
<span className="material-symbols-outlined text-primary text-[28px]" data-weight="fill">shield_locked</span>
<h2 className="font-title-md text-title-md text-on-surface">Security Settings</h2>
</div>
<form className="space-y-6">
<div>
<h3 className="font-body-lg text-body-lg text-on-surface mb-4 font-medium">Change Password</h3>
<div className="space-y-4">
{/* Current Password */}
<div className="relative">
<label className="sr-only" htmlFor="current-password">Current Password</label>
<input className="w-full bg-surface-container-lowest border-0 border-b-2 border-surface-variant focus:border-primary focus:ring-0 px-4 py-3 font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 transition-colors bg-opacity-50 focus:bg-opacity-100 rounded-t-md" id="current-password" placeholder="Current Password" type="password"/>
<button className="absolute right-3 top-3 text-on-surface-variant hover:text-primary transition-colors" type="button">
<span className="material-symbols-outlined text-[20px]">visibility_off</span>
</button>
</div>
{/* New Password */}
<div className="relative">
<label className="sr-only" htmlFor="new-password">New Password</label>
<input className="w-full bg-surface-container-lowest border-0 border-b-2 border-surface-variant focus:border-primary focus:ring-0 px-4 py-3 font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 transition-colors bg-opacity-50 focus:bg-opacity-100 rounded-t-md" id="new-password" placeholder="New Password" type="password"/>
<button className="absolute right-3 top-3 text-on-surface-variant hover:text-primary transition-colors" type="button">
<span className="material-symbols-outlined text-[20px]">visibility_off</span>
</button>
</div>
{/* Confirm New Password */}
<div className="relative">
<label className="sr-only" htmlFor="confirm-password">Confirm New Password</label>
<input className="w-full bg-surface-container-lowest border-0 border-b-2 border-surface-variant focus:border-primary focus:ring-0 px-4 py-3 font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 transition-colors bg-opacity-50 focus:bg-opacity-100 rounded-t-md" id="confirm-password" placeholder="Confirm New Password" type="password"/>
</div>
</div>
</div>
<div className="pt-2">
<button className="w-full bg-secondary text-on-secondary rounded-lg py-3 font-label-sm text-label-sm tracking-wide hover:bg-on-secondary-container transition-colors shadow-sm" type="submit">
                            Update Password
                        </button>
<p className="font-body-md text-body-md text-on-surface-variant text-sm text-center mt-4">
                            Ensuring digital purity, just like our Ghee.
                        </p>
</div>
</form>
</div>
</section>
</main>
  );
}

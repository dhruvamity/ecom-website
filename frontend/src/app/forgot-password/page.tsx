export default function Page() {
  return (
<main className="w-full max-w-4xl grid md:grid-cols-2 bg-surface-container-lowest rounded-2xl overflow-hidden card-shadow relative z-10 border border-surface-container-high">
{/* Illustration Side (Hidden on very small screens, visible on md+) */}
<div className="hidden md:flex flex-col justify-center items-center bg-surface-container-low p-stack-lg relative overflow-hidden">
{/* Decorative circle behind illustration */}
<div className="absolute w-96 h-96 bg-primary-container/20 rounded-full blur-3xl -top-20 -left-20"></div>
<div className="absolute w-80 h-80 bg-secondary-container/30 rounded-full blur-2xl -bottom-10 -right-10"></div>
<img alt="Dhenuh Cow Illustration" className="w-full max-w-sm object-contain z-10 drop-shadow-xl hover:scale-105 transition-transform duration-700 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdvvBUQh8xOIjdnOgAS0zGhI7NxKXvFxYg1Dr8qE9slSge6U1whUNOSYcr-kWRFFe-JgLjbBoGBoULeFv9gng01o4ZG3uUNO5J2EMbPJ06tRJ9_ycqXVpBa1ytYqhMvK0uH8-3tMIRDxp3vZ42YIvhfhBMmfso6PBsGHnH0AN75sV0u_LTo-3Fx7Moui8H3bGJWSbFZhKaPzL9u9xgrCitktvS0_T8VLojuJVFyW5T1jTYR8v_fgIjHup-BCn1QOfc6CY"/>
<div className="mt-stack-md text-center z-10">
<h2 className="font-title-md text-title-md text-primary mb-base">Sacred Nourishment</h2>
<p className="font-body-md text-body-md text-on-surface-variant">Traditional Ayurvedic Heritage</p>
</div>
</div>
{/* Form Side */}
<div className="flex flex-col justify-center p-stack-lg md:px-margin-desktop bg-surface-container-lowest">
{/* Brand Mark / Back to login */}
<div className="flex justify-between items-center mb-stack-lg">
<a className="inline-flex items-center text-on-surface-variant hover:text-primary transition-colors font-label-sm text-label-sm uppercase tracking-wider group" href="#">
<span className="material-symbols-outlined mr-2 text-[18px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
                    Back to Login
                </a>
<h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary italic hidden md:block">Dhenuh</h1>
</div>
{/* Header */}
<div className="mb-stack-md">
<h2 className="font-display-lg text-display-lg text-on-surface mb-stack-sm md:font-display-lg md:text-display-lg font-headline-lg-mobile text-headline-lg-mobile">Reset Password</h2>
<p className="font-body-lg text-body-lg text-on-surface-variant">
                    Enter your email or mobile number to receive a reset link and restore your access to pure wellness.
                </p>
</div>
{/* Form */}
<form action="#" className="space-y-stack-md w-full" method="POST">
{/* Input Field */}
<div className="relative group">
<label className="sr-only" htmlFor="email">Email or Mobile</label>
<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
<span className="material-symbols-outlined text-[20px]">mail</span>
</div>
<input className="block w-full pl-10 pr-3 py-4 bg-surface-container-lowest border-b-2 border-outline-variant focus:border-primary text-on-surface placeholder-on-surface-variant/60 font-body-lg text-body-lg focus:outline-none focus:ring-0 transition-colors input-glow rounded-t-lg" id="email" name="email" placeholder="Email or Mobile Number" required type="text"/>
{/* Bottom animated border line effect */}
<div className="absolute bottom-0 left-0 h-0.5 bg-primary w-0 group-focus-within:w-full transition-all duration-300 ease-out"></div>
</div>
{/* Primary CTA */}
<button className="w-full bg-primary text-on-primary py-4 px-6 rounded-lg font-title-md text-title-md hover:bg-surface-tint hover:shadow-lg transition-all duration-300 btn-press flex justify-center items-center gap-2 group" type="submit">
<span>Send Reset Link</span>
<span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</form>
{/* Support Link */}
<div className="mt-stack-lg text-center">
<p className="font-body-md text-body-md text-on-surface-variant">
                    Having trouble? <a className="text-primary hover:underline font-medium" href="#">Contact Support</a>
</p>
</div>
{/* Mobile Brand Mark */}
<div className="mt-stack-lg text-center md:hidden">
<h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary italic">Dhenuh</h1>
</div>
</div>
</main>
  );
}

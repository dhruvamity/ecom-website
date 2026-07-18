import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg text-center">
      <div className="mb-8">
        <span className="material-symbols-outlined text-[100px] text-tertiary opacity-70">
          grass
        </span>
      </div>
      <h1 className="font-display-lg text-display-lg text-primary mb-4">Off the Pasture!</h1>
      <p className="font-body-lg text-on-surface-variant max-w-[500px] mx-auto mb-8">
        It looks like you've wandered a bit too far. We couldn't find the page you're looking for, but there's plenty of pure Vedic ghee waiting for you back home.
      </p>
      <Link href="/" className="inline-block bg-primary text-on-primary font-title-md py-3 px-8 rounded-full hover:bg-surface-tint transition-all active:scale-95 shadow-md">
        Return Home
      </Link>
    </main>
  );
}

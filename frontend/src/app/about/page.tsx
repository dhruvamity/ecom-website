import Image from "next/image";
import Link from "next/link";

export default function OurStoryPage() {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="w-full relative h-[400px] md:h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 w-full h-full bg-primary/90 -z-10"></div>
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfBBoa37PfaOaz54pltag1tb2_-zfSC3jC51d8LuNYfWam33Tx29zf4lnym-UIBOTRb0uZ69l_0GWS8aD0vN8vjgNhh5phXaqPLxz2uJGPnqal456sQTTq6NtZJOpMreFOKUtsGK0JzkG_HbMNRTrm_M4hkqcR4FSmghlDu0tVyhU3TB8zm1u3z4sbxdQ5tXrB_ZCK_ko7P1zcAgmizqaxvwaktxjAf9f5_YdmcMSW6JLaFAuYbHE2x8EGR2i5csrMbZM"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40 -z-10"
          alt="Cows grazing"
        />
        <div className="text-center px-4 max-w-3xl">
          <h1 className="font-display-lg text-display-lg text-on-primary mb-6 drop-shadow-md">Rooted in Tradition</h1>
          <p className="font-body-lg text-on-primary text-lg md:text-xl leading-relaxed drop-shadow-md">
            Dhenuh Cow Ghee was born out of a profound respect for ancient Ayurvedic principles and a desire to bring truly unadulterated, sacred nourishment back to modern homes.
          </p>
        </div>
      </section>

      {/* The Process Section */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-6">The Bilona Method</h2>
            <p className="font-body-md text-on-surface-variant mb-4 leading-relaxed">
              True ghee is not merely clarified butter; it is the essence of milk, achieved through time, patience, and devotion. We follow the ancient Vedic 'Bilona' method.
            </p>
            <ul className="space-y-4 mt-6">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-1">check_circle</span>
                <div>
                  <strong className="text-on-surface font-title-md">A2 Milk Sourcing</strong>
                  <p className="text-on-surface-variant font-body-sm mt-1">We source milk exclusively from free-grazing, indigenous cow breeds.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-1">check_circle</span>
                <div>
                  <strong className="text-on-surface font-title-md">Curd Setting</strong>
                  <p className="text-on-surface-variant font-body-sm mt-1">The milk is boiled in earthen pots and set to curd overnight using natural cultures.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-1">check_circle</span>
                <div>
                  <strong className="text-on-surface font-title-md">Pre-Dawn Churning</strong>
                  <p className="text-on-surface-variant font-body-sm mt-1">The curd is hand-churned using a wooden bilona before sunrise to extract the purest butter (makkhan).</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-lg h-[400px]">
             <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUf4AgyzcYwJunq8pmLUHgXupE4tIQCg5usCFM0d4r5Rhrs3rmX1P-W_62pXcKDBceNErcV9eYuW7fv7ZlZ-wMImCVRYGeI1QArPwIsLOoOWubkPUTU4e0gZcuxeB6IfutmcHW8OhTxWdEIVV08QqBEJd6BdyU9ejyjNA70ljUFTAmiJDw8RvUC1gYG3LaQKQ2RNArrFH9aU_AFt8f6hqo-JQd2OEGEff57AT1nTEa-MX7qdr4HBJU0Q"
              className="w-full h-full object-cover"
              alt="Ghee Jar"
            />
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="bg-surface-container-low py-stack-lg text-center px-4">
        <h2 className="font-headline-md text-headline-md text-on-surface mb-6">Experience the Difference</h2>
        <Link href="/shop" className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-sm uppercase tracking-wider hover:bg-primary/90 transition-all shadow-md inline-block">
          Shop Our Collection
        </Link>
      </section>
    </main>
  );
}

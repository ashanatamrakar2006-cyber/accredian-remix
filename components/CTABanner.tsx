/**
 * CTABanner Component
 *
 * A prominent call-to-action banner placed near the end of
 * the page, encouraging visitors to get in touch. Purely
 * presentational — no state or interactivity needed.
 */
export default function CTABanner() {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-blue-600 rounded-3xl px-6 sm:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left side: icon + heading + subtext */}
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 shrink-0 bg-white/20 rounded-xl flex items-center justify-center text-white text-2xl">
              🎧
            </div>
            <div>
              <h2 className="text-white text-lg sm:text-2xl font-bold">
                Want to Learn More About Our Training Solutions?
              </h2>
              <p className="text-blue-100 text-sm mt-1">
                Get expert guidance for your team&apos;s success!
              </p>
            </div>
          </div>
  
          {/* Right side: CTA button */}
          <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg whitespace-nowrap hover:bg-blue-50 transition-colors">
            Contact Us →
          </button>
        </div>
      </section>
    );
  }
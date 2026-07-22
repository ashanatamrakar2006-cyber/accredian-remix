import Image from "next/image";

/**
 * Hero Component
 *
 * The main landing banner shown right below the navbar.
 * Contains the primary headline, supporting text, key
 * highlight points, a call-to-action button, and a
 * supporting image on larger screens.
 */
export default function Hero() {
  const highlights = [
    "Tailored Solutions",
    "Industry Insights",
    "Expert Guidance",
  ];

  return (
    <section id="home" className="max-w-7xl mx-auto mt-8 px-4 sm:px-6">
      <div className="bg-blue-50 rounded-3xl px-6 sm:px-12 py-12 flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left column: text content */}
        <div className="max-w-xl">
          <h2 className="text-3xl sm:text-5xl font-bold leading-tight text-gray-900">
            Future-Ready{" "}
            <span className="text-blue-600">Skills</span> For Your{" "}
            <span className="text-teal-500">Workforce</span>
          </h2>

          <p className="mt-5 text-gray-600 text-base sm:text-lg">
            Build high-performing teams through expert-led, industry-aligned learning programs.
          </p>

          <ul className="mt-6 flex flex-wrap gap-4">
            {highlights.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <span className="w-5 h-5 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-xs">
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>

          <button className="mt-8 bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold px-6 py-3 rounded-lg">
            Enquire Now
          </button>
        </div>

        {/* Right column: illustration */}
        <div className="hidden md:block shrink-0">
        <Image
  src="/hero-illustration.png"
  alt="Team collaborating on laptops"
  width={400}
  height={320}
  priority
  style={{ width: "100%", height: "auto" }}
  className="rounded-2xl"
/>
        </div>
      </div>
    </section>
  );
}
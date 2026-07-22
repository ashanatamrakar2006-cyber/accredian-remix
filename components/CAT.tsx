/**
 * CAT (Competency Assessment Test) Component
 *
 * Showcases the platform's skill-assessment tool — helps
 * enterprises evaluate team competency levels before and
 * after training programs.
 */
import Image from "next/image";
export default function CAT() {
    const steps = [
      "Take a quick skill assessment test",
      "Get a detailed competency report",
      "Receive personalized learning recommendations",
    ];
  
    return (
      <section id="cat" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-gray-50 rounded-3xl px-6 sm:px-12 py-12 flex flex-col md:flex-row items-center gap-10">
          
          {/* Left column: text content */}
          <div className="flex-1">
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">
              Competency <span className="text-blue-600">Assessment Test</span>
            </h2>
            <p className="text-gray-600 mb-6">
              Identify skill gaps across your team with our structured
              assessment framework, designed to benchmark real capability.
            </p>
  
            <ul className="space-y-3">
              {steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="w-6 h-6 shrink-0 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-semibold">
                    {index + 1}
                  </span>
                  <span className="text-sm text-gray-700">{step}</span>
                </li>
              ))}
            </ul>
  
            <button className="mt-8 bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold px-6 py-3 rounded-lg">
              Take the Assessment
            </button>
          </div>
  
          {/* Right column: visual placeholder */}
          <div className="hidden md:block shrink-0">
          <Image
  src="/cat-illustration.png"
  alt="Assessment and evaluation illustration"
  width={300}
  height={300}
  style={{ width: "100%", height: "auto" }}
  className="rounded-2xl"
/>
</div>
        </div>
      </section>
    );
  }
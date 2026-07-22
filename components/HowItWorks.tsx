/**
 * HowItWorks Component
 *
 * Explains the platform's process in simple numbered steps —
 * gives visitors a clear picture of the customer journey from
 * enquiry to skill development.
 */
export default function HowItWorks() {
    const steps = [
      {
        title: "Share Your Requirements",
        description: "Tell us your team's skill gaps and business goals.",
      },
      {
        title: "Get a Custom Learning Plan",
        description: "We design a program tailored to your enterprise needs.",
      },
      {
        title: "Train With Experts",
        description: "Your team learns from industry practitioners, live or self-paced.",
      },
      {
        title: "Track Progress & Impact",
        description: "Monitor skill growth with reports and completion metrics.",
      },
    ];
  
    return (
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
          How It <span className="text-blue-600">Works</span>
        </h2>
  
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              {/* Step number badge */}
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mb-4">
                {index + 1}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-600">{step.description}</p>
  
              {/* Connector line between steps (hidden on mobile, hidden after last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-5 left-full w-full h-px bg-gray-200 -translate-x-6" />
              )}
            </div>
          ))}
        </div>
      </section>
    );
  }
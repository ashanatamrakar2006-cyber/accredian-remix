/**
 * EnterpriseEdge Component
 *
 * Highlights the platform's core value propositions/features
 * in a card-based grid layout. This is the "why choose us"
 * section of the landing page.
 */
export default function EnterpriseEdge() {
    const features = [
      {
        title: "Industry-Aligned Curriculum",
        description: "Programs built with real business outcomes in mind, not just theory.",
      },
      {
        title: "Expert-Led Sessions",
        description: "Learn directly from practitioners with hands-on industry experience.",
      },
      {
        title: "Flexible Learning Paths",
        description: "Self-paced or cohort-based options that fit your team's schedule.",
      },
      {
        title: "Measurable Impact",
        description: "Track skill growth with assessments and progress dashboards.",
      },
    ];
  
    return (
      <section id="edge" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
          The <span className="text-blue-600">Enterprise Edge</span>
        </h2>
  
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center font-bold mb-4">
                ✓
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }
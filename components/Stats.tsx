/**
 * Stats Component
 *
 * Displays key achievement metrics ("Our Track Record")
 * in a simple grid layout. Purely presentational —
 * no client-side interactivity needed.
 */
export default function Stats() {
    // Stat data — easy to update numbers/labels from one place
    const stats = [
      { value: "500+", label: "Enterprise Clients" },
      { value: "50,000+", label: "Learners Trained" },
      { value: "95%", label: "Satisfaction Rate" },
      { value: "120+", label: "Expert Instructors" },
    ];
  
    return (
      <section id="stats" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-12">
          Our <span className="text-blue-600">Track Record</span>
        </h2>
  
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-3xl sm:text-4xl font-bold text-blue-600">
                {stat.value}
              </span>
              <span className="mt-2 text-sm text-gray-600">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>
    );
  }
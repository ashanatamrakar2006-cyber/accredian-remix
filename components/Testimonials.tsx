/**
 * Testimonials Component
 *
 * Displays client feedback in a card grid to build trust
 * and social proof. Purely presentational — no interactivity
 * needed, so this stays a Server Component.
 */
export default function Testimonials() {
    const testimonials = [
      {
        name: "Ananya Sharma",
        role: "HR Director, TechNova",
        quote:
          "The training programs transformed how our team approaches problem-solving. Measurable results within weeks.",
      },
      {
        name: "Rahul Mehta",
        role: "L&D Head, Orbit Systems",
        quote:
          "Flexible scheduling and expert instructors made this the smoothest upskilling rollout we've done.",
      },
      {
        name: "Priya Nair",
        role: "VP Operations, Vertex Group",
        quote:
          "The competency assessments gave us clear visibility into skill gaps we didn't even know existed.",
      },
    ];
  
    return (
      <section id="testimonials" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
          What Our <span className="text-blue-600">Clients Say</span>
        </h2>
  
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm"
            >
              {/* Quote text */}
              <p className="text-sm text-gray-700 mb-6 leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
  
              {/* Author info */}
              <div>
                <p className="font-semibold text-gray-900 text-sm">
                  {testimonial.name}
                </p>
                <p className="text-xs text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
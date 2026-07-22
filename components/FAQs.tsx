"use client";

import { useState } from "react";

/**
 * FAQs Component
 *
 * Accordion-style frequently asked questions section.
 * Uses "use client" + useState because clicking a question
 * needs to toggle that answer open/closed dynamically.
 */
export default function FAQs() {
  const faqs = [
    {
      question: "How long does a typical training program take?",
      answer:
        "Program duration varies by team size and goals, typically ranging from 4 to 12 weeks depending on the skill depth required.",
    },
    {
      question: "Can programs be customized for our industry?",
      answer:
        "Yes, every program is tailored based on your team's existing skill level and industry-specific requirements.",
    },
    {
      question: "Do you offer both online and offline sessions?",
      answer:
        "We offer flexible formats — fully online, in-person, or a hybrid mix based on what works best for your team.",
    },
    {
      question: "How do you measure training effectiveness?",
      answer:
        "We use pre- and post-training assessments along with progress dashboards to track measurable skill improvement.",
    },
  ];

  // Tracks which FAQ index is currently open (null = none open)
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <h2 className="text-2xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
        Frequently Asked <span className="text-blue-600">Questions</span>
      </h2>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={faq.question}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              {/* Question row — clicking toggles the answer */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-gray-900 hover:bg-gray-50 transition-colors"
              >
                {faq.question}
                <span className="text-blue-600 text-xl">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {/* Answer — only rendered when this FAQ is open */}
              {isOpen && (
                <div className="px-5 pb-4 text-sm text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
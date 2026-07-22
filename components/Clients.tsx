"use client";

import { useEffect, useState } from "react";

export default function Clients() {
  const [clients, setClients] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/clients")
      .then((res) => res.json())
      .then((data) => {
        setClients(data.clients);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch clients:", err);
        setLoading(false);
      });
  }, []);

  return (
    <section id="clients" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <h2 className="text-2xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
        Trusted By <span className="text-teal-500">Leading Companies</span>
      </h2>

      {loading ? (
        <p className="text-center text-gray-400 text-sm">Loading clients...</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {clients.map((name) => (
            <div key={name} className="flex items-center justify-center h-20 bg-gray-50 rounded-xl text-gray-500 text-sm font-medium border border-gray-100">
              {name}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
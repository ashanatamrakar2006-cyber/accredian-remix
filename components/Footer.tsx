/**
 * Footer Component
 *
 * The site's bottom section — contains brand info, quick links,
 * contact details, and social icons. Purely presentational.
 */
export default function Footer() {
    const quickLinks = ["About", "Blog", "Why Us"];
    const socials = ["Facebook", "LinkedIn", "Twitter", "Instagram", "YouTube"];
  
    return (
      <footer className="border-t border-gray-100 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between gap-10">
            
            {/* Brand + socials */}
            <div>
              <h2 className="text-xl font-bold text-blue-600">
                accredian<span className="text-teal-500">.remix</span>
              </h2>
              <p className="text-xs text-gray-400 mt-1 mb-4">
                credentials, reimagined
              </p>
  
              {/* Social icons — using text labels instead of icon library to keep this dependency-free */}
              <div className="flex gap-3 text-xs text-gray-500">
                {socials.map((social) => (
                  <span
                    key={social}
                    className="border border-gray-200 rounded-full px-3 py-1 hover:text-blue-600 hover:border-blue-200 transition-colors cursor-pointer"
                  >
                    {social}
                  </span>
                ))}
              </div>
            </div>
  
            {/* Quick links column */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 text-sm">
                Company
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {quickLinks.map((link) => (
                  <li key={link} className="hover:text-blue-600 cursor-pointer">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
  
            {/* Contact info column */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 text-sm">
                Contact Us
              </h3>
              <p className="text-sm text-gray-600">
                Email:{" "}
                <span className="text-blue-600">enterprise@remix.example.com</span>
              </p>
              <p className="text-sm text-gray-600 mt-2">
                4th Floor, Sector 18, Gurugram, Haryana
              </p>
            </div>
          </div>
  
          {/* Bottom copyright bar */}
          <div className="border-t border-gray-100 mt-10 pt-6 text-center text-xs text-gray-400">
            © 2026 Accredian Enterprise Remix. Built as a demo project — not
            affiliated with Accredian.
          </div>
        </div>
      </footer>
    );
  }
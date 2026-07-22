# Accredian Enterprise Remix

A partial clone/reimagining of the Accredian Enterprise landing page, built with Next.js and Tailwind CSS as part of the Full Stack Developer Intern screening assignment.

**Live Demo:** [Add your Vercel link here after deployment]
**Reference Site:** https://enterprise.accredian.com/

---

## Setup Instructions

1. Clone the repository:

git clone https://github.com/ashanatamrakar2006/accredian-remix.git
cd accredian-remix

2. Install dependencies:

npm install

3. Run the development server:

npm run dev

4. Open http://localhost:3000 in your browser.

---

## Approach

I broke the landing page down into 11 independent, reusable components (Navbar, Hero, Stats, Clients, Enterprise Edge, CAT, How It Works, FAQs, Testimonials, CTA Banner, and Footer), each in its own file under /components. This keeps the codebase easy to navigate and makes individual sections simple to update or reorder without affecting others.

Key decisions:
- Used the Next.js App Router with a clear separation between Server Components (static sections like Hero, Stats) and Client Components (interactive sections like Navbar's mobile menu and the FAQ accordion) to keep bundle size minimal.
- Styled entirely with Tailwind CSS utility classes for consistency and fast iteration, using a blue + teal color palette as a distinct visual identity rather than directly copying the reference site's exact styling.
- Built a mock API route (/app/api/clients/route.ts) that the Clients section fetches from using useEffect + fetch, to demonstrate API integration within the Next.js App Router pattern.
- Used next/image for illustrations (sourced from unDraw, free-to-use) instead of plain img tags, for automatic optimization.
- Focused on clean structure and responsive behavior (mobile + desktop) over pixel-perfect matching of the reference site, per the assignment's guidance.

---

## AI Usage Explanation

I used Claude (Anthropic) throughout development for:
- Scaffolding the initial Next.js project structure and folder organization.
- Generating the boilerplate for each section component (Navbar, Hero, Stats, Clients, etc.) based on my description of the reference site's layout.
- Debugging TypeScript/JSX errors (e.g., missing closing tags, incorrect file paths) during development.
- Writing the mock API route and connecting it to the Clients component via fetch.

What I did manually:
- Took my own screenshots of the reference site and described each section's layout and content to guide the AI's output, rather than having it guess.
- Reviewed and tested every component in the browser after each step, including checking responsive behavior using Chrome DevTools' device toolbar.
- Chose the project's naming, color palette (blue + teal instead of blue-only), and content wording to avoid directly mirroring the original site's copy.
- Fixed file/folder structure issues that came up during setup (e.g., recreating missing component files).

---

## Improvements With More Time

- Add real backend persistence for the lead capture form (currently out of scope) using a database like PostgreSQL or a service like Supabase.
- Add subtle scroll-triggered animations (fade-in/slide-up) for a more polished feel.
- Add a dark mode toggle.
- Replace placeholder testimonial/client data with a properly structured CMS-driven content source.
- Add unit tests for components using Jest and React Testing Library.
- Improve accessibility (ARIA labels, keyboard navigation for the FAQ accordion).

---

## Tech Stack

- Next.js 16 (App Router)
- React (Functional Components + Hooks)
- Tailwind CSS
- TypeScript
- Deployed on Vercel
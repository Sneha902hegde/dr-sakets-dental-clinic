# Project memory

## Product intent & audience

- Vite + React website for Dr. Saket's Orthodontic and Multispeciality Dental Clinic (Pune), serving patients researching doctors, services, and safety standards.
- Core content includes About ("People Behind Every Smile"), individual consultant profiles, and sterilization/safety info.

## Brand personality & voice

- Warm, professional, trust-oriented; detailed formal third-person bios for consultants.
- Bios follow a consistent structure: credentials/education, expertise list, academic achievements, and a closing patient-care philosophy statement emphasizing comfort and reduced anxiety.

## Visual design & UX direction

- Tech stack: Vite + React, JSX, Tailwind CSS, Lucide React icons (no extra UI/icon packages unless requested).
- Consultant profile page pattern: photo, name with credentials, role/title line, full bio, bulleted areas of expertise, philosophy section, CTAs to book appointment and explore related treatments.
- Prefer real images over placeholders when assets exist; match supplied photos to correct person.
- Responsive layout, subtle interactions; production-quality per `.bolt/prompt`.

## Decisions, constraints & rationale

- Navigation restructured: no standalone consultants landing page. "Our Consultants" is a heading inside the header (nested under About Us hover) with a dropdown linking to each consultant's own profile page.
- Routes/SEO/sitemap updated for per-consultant pages; old combined page removed; About page button link updated; build verified.
- Dr. Aheli Pal profile fully expanded from user-supplied content: MDS (Oral & Maxillofacial Surgery, Sharad Pawar Dental College, DMIMS), BDS (Manipal), Laser Dentistry Fellowship (University of Genoa, Italy), ATLS provider, DHA (Dubai) eligibility; expertise spans impaction surgery, implants (bone grafting, sinus lifts, full-mouth rehab), surgical orthodontics/TADs, oral pathology, laser-assisted surgery, TMJ/facial pain; academic highlights: 9+ publications, design patent (Single Piece Hybrid Dental Implant), copyright (TMJ Assessment Proforma).
- Consultant roster: Dr. Saket, Dr. Aheli Pal, Dr. Deep Shah (Endodontist), Dr. Maitreyee Bhosle Shah (Paediatric Dentist & Laser Specialist); Dr. Saket and Dr. Sneha placeholders replaced with real portraits.
- Sterilization section highlights Class B autoclave, ultrasonic cleanser, water distiller.
- Consultant data lives in a shared data source so cards and profile pages stay in sync; dropdown/profile pattern should remain reusable as roster grows.
- **Appointment CTA convention (site-wide):** every "Book Appointment" button (header, home hero, service pages, braces/gallery pages, About page, doctor/consultant profiles, footer contact card, closing CTA bands) must route to the contact page and scroll directly to the appointment form (section id `book`) via `navigateToSection('book')` — never to the top of the contact page or a local section. Apply this pattern to any new Book Appointment CTAs.
- A shared helper (`navigateToSection`) handles cross-page navigation plus scroll-to-form; reuse it rather than ad-hoc links.

## Open questions & assumptions

- Dr. Aheli's card may still use a placeholder/older photo — confirm/replace with real portrait.
- Dropdown lives under About Us hover; user may want it top-level later — verify preferred placement.
- Image asset paths inferred from project files; verify mapping when new doctors/photos are added.
- Full site route map not yet documented; update as work progresses.
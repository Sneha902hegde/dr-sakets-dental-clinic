# Project memory

## Product intent & audience

- Vite + React website for Dr. Saket's Orthodontic and Multispeciality Dental Clinic (Pune), serving patients researching doctors, services, and safety standards.
- Core content includes About ("People Behind Every Smile"), individual consultant profiles, and sterilization/safety info.

## Brand personality & voice

- Warm, professional, trust-oriented; detailed formal third-person bios for consultants.
- Bios follow a consistent structure: credentials/education, expertise list, academic achievements, and a closing patient-care philosophy statement emphasizing comfort and reduced anxiety.

## Visual design & UX direction

- Tech stack: Vite + React, JSX, Tailwind CSS, Lucide React icons (no extra UI/icon packages unless requested).
- Consultant profile page pattern: photo, name with credentials, role/title line, full bio, bulleted expertise, philosophy section, CTAs to book appointment and related treatments.
- Prefer real images over placeholders when assets exist; match supplied photos to correct person.
- Responsive layout, subtle interactions; production-quality per `.bolt/prompt`.
- Emergency banner component (red emergency icon, call + WhatsApp buttons) on contact page and home page (under hero, above "dental care that puts you first" section).

## Decisions, constraints & rationale

- Navigation: no standalone consultants landing page. "Our Consultants" is a heading inside the header (nested under About Us hover) with a dropdown linking to each consultant's profile page.
- Routes/SEO/sitemap updated per consultant; new consultants get route, dropdown entry, SEO metadata, and sitemap entry; old combined page removed; About page button link updated.
- Consultant roster: Dr. Saket, Dr. Aheli Pal, Dr. Deep Shah (Endodontist), Dr. Maitreyee Bhosle Shah (Paediatric Dentist & Laser Specialist), Dr. Prajwal Sonawane (Paediatric Dentist — BDS MUHS, MDS Paediatric & Preventive Dentistry from Pravara Institute; visiting consultant across Pune/PCMC; focus: preventive dentistry, minimally invasive care for early decay/white spot lesions, interceptive orthodontics, root canals and crowns for milk teeth).
- Dr. Aheli Pal profile fully expanded from user-supplied content: MDS (Oral & Maxillofacial Surgery, Sharad Pawar Dental College, DMIMS), BDS (Manipal), Laser Dentistry Fellowship (University of Genoa, Italy), ATLS provider, DHA (Dubai) eligibility; expertise spans impaction surgery, implants (bone grafting, sinus lifts, full-mouth rehab), surgical orthodontics/TADs, oral pathology, laser-assisted surgery, TMJ/facial pain; academic highlights: 9+ publications, design patent (Single Piece Hybrid Dental Implant), copyright (TMJ Assessment Proforma).
- Dr. Saket and Dr. Sneha placeholders replaced with real portraits; Dr. Prajwal added with supplied photo.
- Sterilization section highlights Class B autoclave, ultrasonic cleanser, water distiller; also states each instrument set is individually wrapped and sealed after sterilization, staying protected and untouched until opened for treatment (wording placed after the protocol overview on the Our Clinic page).
- Consultant data lives in a shared data source so cards and profile pages stay in sync; dropdown/profile pattern reusable as roster grows.
- **Appointment CTA convention (site-wide):** every "Book Appointment" button routes to contact page and scrolls to the appointment form (section id `book`) via `navigateToSection('book')` — never top of contact page or a local section. Apply to any new Book Appointment CTAs.
- Shared helper (`navigateToSection`) handles cross-page navigation plus scroll-to-form; reuse it rather than ad-hoc links.
- Emergency banner placement pattern: under hero, above trust section; mirror if added to more pages.
- Fixed a duplicate import in the braces page's "Why choose Dr. Saket" section; site builds cleanly.

## Open questions & assumptions

- Dropdown lives under About Us hover; user may want it top-level later — verify preferred placement.
- Image asset paths inferred from project files; verify mapping when new doctors/photos are added.
- Full site route map not yet documented; update as work progresses.
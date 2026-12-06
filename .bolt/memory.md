# Project memory

## Product intent & audience

- Vite + React starter project for a dental/medical practice website (About page references "People Behind Every Smile").
- Audience likely patients seeking information about the clinic, its doctors, and safety/sterilization standards.

## Brand personality & voice

- Warm, professional, trust-oriented (smile/dental framing).
- Production-quality, polished presentation expected by default per `.bolt/prompt`.
- Consultant profiles written in full, formal third-person bios covering education, clinical interests, and care philosophy.

## Visual design & UX direction

- Tech stack: Vite + React, JSX, Tailwind CSS, Lucide React icons (no extra UI/icon packages unless requested).
- Doctor profile cards pattern: photo (real when available), name, title, full bio text.
- Prefer real images over placeholders when assets already exist in the project; photos supplied per doctor must be matched correctly to the right person.
- Responsive layout, subtle interactions, profiles may link to relevant care sections.

## Decisions, constraints & rationale

- Sterilization section: hospital-grade protocol; highlights Class B autoclave, ultrasonic cleanser, water distiller; placed after clinic overview.
- Dr. Saket and Dr. Sneha placeholders replaced with existing real portraits; Dr. Aheli card unchanged.
- Our Consultants page expanded with two new consultant profiles using user-supplied photos and bios:
  - Dr. Deep Shah, Consultant Endodontist (BDS KLE Dental College, Belgaum; MDS Coorg Dental College — Conservative Dentistry & Endodontics; root canal, TMJ, occlusal therapy, laser-assisted treatments, full-mouth rehab).
  - Dr. Maitreyee Bhosle Shah, Paediatric Dentist & Laser Specialist (BDS KLE Belagavi; MDS Paediatric Dentistry, RGUHS Bengaluru; paediatric laser applications, tongue-tie assessment, PBM/PDT).
- Dr. Aheli Pal's consultant profile retained alongside the two new ones.
- Avoid installing additional packages for UI/themes/icons unless absolutely necessary.

## Open questions & assumptions

- Exact image asset paths inferred from project files; confirm mapping when new doctors/photos are added.
- Dr. Aheli may also need a real photo update later.
- Broader site structure (routes, pages) not yet fully mapped — update as work progresses.
- Sterilization copy/equipment list based on user request; verify accuracy if clinical details change.
- Consultant roster may keep growing; card pattern should stay reusable.
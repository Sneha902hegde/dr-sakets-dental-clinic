# Project memory

## Product intent & audience

- Vite + React website for Dr. Saket's Orthodontic and Multispeciality Dental Clinic (Pune), serving patients researching doctors, services, and safety standards.
- Core pages include About ("People Behind Every Smile"), Our Consultants, sterilization/safety info.

## Brand personality & voice

- Warm, professional, trust-oriented; detailed formal third-person bios for consultants.
- Bios follow a consistent structure: credentials/education, expertise list, academic achievements, and a closing patient-care philosophy statement emphasizing comfort and reduced anxiety.

## Visual design & UX direction

- Tech stack: Vite + React, JSX, Tailwind CSS, Lucide React icons (no extra UI/icon packages unless requested).
- Doctor profile pattern: photo, name with credentials, title line, full bio; profiles can include dedicated sections (e.g., academics/innovation) and bulleted expertise lists.
- Prefer real images over placeholders when assets exist; match supplied photos to correct person.
- Responsive layout, subtle interactions; production-quality per `.bolt/prompt`.

## Decisions, constraints & rationale

- Dr. Aheli Pal's profile fully expanded with user-supplied content: MDS (Oral & Maxillofacial Surgery, Sharad Pawar Dental College, DMIMS), BDS (Manipal), Laser Dentistry Fellowship (University of Genoa, Italy), ATLS provider, DHA (Dubai) eligibility.
- Her expertise list covers wisdom tooth/impaction surgery, implants (bone grafting, sinus lifts, full-mouth rehab), surgical orthodontics/TADs, oral pathology, laser-assisted surgery, TMJ/facial pain.
- Academic highlights added: 9+ peer-reviewed publications, registered design patent (Single Piece Hybrid Dental Implant), registered copyright (TMJ Assessment Proforma).
- Updated in shared profile data so consultant card and individual profile page both reflect it; build verified successful.
- Earlier: Dr. Saket and Dr. Sneha placeholders replaced with real portraits; two consultants added (Dr. Deep Shah, Endodontist; Dr. Maitreyee Bhosle Shah, Paediatric Dentist & Laser Specialist). Sterilization section highlights Class B autoclave, ultrasonic cleanser, water distiller.

## Open questions & assumptions

- Dr. Aheli's card may still use a placeholder/older photo — confirm/replace with real portrait.
- Image asset paths inferred from project files; verify mapping when new doctors/photos are added.
- Broader site structure (routes/pages) not fully mapped; update as work progresses.
- Consultant roster may keep growing; card/profile pattern should stay reusable.
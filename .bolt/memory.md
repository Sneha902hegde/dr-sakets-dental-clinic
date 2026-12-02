# Project memory

## Product intent & audience

- Vite + React starter project for a dental/medical practice website (About page references "People Behind Every Smile").
- Audience likely patients seeking information about the clinic, its doctors, and safety/sterilization standards.

## Brand personality & voice

- Warm, professional, trust-oriented (smile/dental framing).
- Production-quality, polished presentation expected by default per `.bolt/prompt`.

## Visual design & UX direction

- Tech stack: Vite + React, JSX, Tailwind CSS, Lucide React icons (no extra UI/icon packages unless requested).
- About page includes "People Behind Every Smile" doctor profile cards (real photos where available; placeholders otherwise).
- Sterilization section added to the About/Clinic story area: responsive layout, equipment highlights with readable details, subtle interactions, supplied photo included.
- Prefer real images over placeholders when assets already exist in the project.

## Decisions, constraints & rationale

- Sterilization section presents hospital-grade, best-in-class protocol; highlights Class B autoclave, top-class ultrasonic cleanser, water distiller for safe/clean water.
- Section placed after clinic overview; targeted addition preserving rest of page.
- Dr. Saket and Dr. Sneha placeholders replaced with existing real portraits; Dr. Aheli card left unchanged.
- Avoid installing additional packages for UI/themes/icons unless absolutely necessary.

## Open questions & assumptions

- Exact image asset paths inferred from project files; confirm if new doctors or new images are added.
- Dr. Aheli may also need a real photo update later.
- Broader site structure (routes, pages) not yet fully mapped — update as work progresses.
- Sterilization section copy/equipment list based on user request; verify accuracy if clinical details change.
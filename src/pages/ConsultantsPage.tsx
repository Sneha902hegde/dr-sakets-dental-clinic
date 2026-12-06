import { useEffect } from 'react';
import { ArrowRight, Baby, HeartPulse, UserRound } from 'lucide-react';
import { useNav, type Page } from '../hooks/useNav';
import Section from '../components/Section';
import { Reveal, Stagger, StaggerItem } from '../components/Reveal';
import Contact from '../components/Contact';

type ConsultantProfile = {
  name: string;
  role: string;
  text: string;
  bio: string[];
  image?: string;
  icon: typeof UserRound;
  page: Page;
};

const consultants: ConsultantProfile[] = [
  {
    name: 'Dr. Aheli Pal, MDS',
    role: 'Consultant Oral & Maxillofacial Surgeon | Dental Implantologist | Laser Dentistry Fellow',
    text: 'Over 5 years of clinical and hospital-based surgical experience focused on precise, gentle oral surgery and implant care.',
    bio: [
      'Dr. Aheli Pal is a highly accomplished Oral and Maxillofacial Surgeon with over 5 years of extensive clinical and hospital-based surgical experience. Renowned for her precision, gentle approach and commitment to patient comfort, she leads oral surgery and dental implantology care at Dr. Saket’s Orthodontic and Multispeciality Dental Clinic.',
      'She completed her BDS from Manipal College of Dental Sciences, Manipal, followed by her MDS in Oral and Maxillofacial Surgery from Sharad Pawar Dental College, DMIMS. She also holds an international Fellowship in Laser Dentistry from the University of Genoa, Italy, is a certified ATLS provider and has active Specialist Oral & Maxillofacial Surgeon eligibility with the Dubai Health Authority.',
      'Her clinical expertise includes painless wisdom tooth and impaction surgery, dental implants, surgical orthodontics and jaw alignment, jaw cysts and biopsies, laser-assisted oral surgery, and TMJ and facial pain management.',
      'Dr. Aheli has authored over 9 peer-reviewed research publications, regularly speaks at scientific conferences, and holds a Registered Design Patent for a Single Piece Hybrid Dental Implant and a registered copyright for a Comprehensive TMJ Assessment Proforma. She believes surgical care should never feel intimidating and explains every step clearly for a safe, stress-free recovery.',
    ],
    image: '/images/about/oral_surgeon_in_aundh,_nagras_road.jpeg',
    icon: UserRound,
    page: 'our-team-dr-aheli',
  },
  {
    name: 'Dr. Maitreyee Bhosle Shah',
    role: 'Consultant Paediatric Dentist & Laser Specialist',
    text: 'Gentle, preventive and growth-focused dental care for infants, children and adolescents.',
    bio: [
      'Dr. Maitreyee Bhosle Shah is a Paediatric Dentist and Laser Specialist dedicated to gentle, preventive and growth-focused dental care for infants, children and adolescents. She completed her BDS from KLE Dental College, Belagavi, and her MDS in Paediatric Dentistry from Rajiv Gandhi University of Health Sciences, Bengaluru.',
      'Her clinical approach emphasises early intervention, preventive dentistry and the evaluation of oral habits and breathing patterns to support healthy oral and craniofacial development. With expertise in paediatric dental laser applications, she provides minimally invasive care, including assessment and treatment of infant tongue-tie when clinically indicated. She also incorporates photobiomodulation (PBM) and photodynamic therapy (PDT) into selected treatment protocols to support tissue healing and patient comfort.',
    ],
    image: '/images/Pedodontist_Aundh.jpg',
    icon: Baby,
    page: 'pediatric-dentistry',
  },
  {
    name: 'Dr. Deep Shah',
    role: 'Consultant Endodontist',
    text: 'Precision-focused care for dental pulp conditions, infections, root canal treatment and natural tooth preservation.',
    bio: [
      'Dr. Deep Shah is a Consultant Endodontist dedicated to the diagnosis and treatment of conditions affecting the dental pulp and surrounding tissues. He completed his BDS from KLE Dental College, Belgaum, followed by his MDS from Coorg Dental College, specialising in Conservative Dentistry and Endodontics.',
      'His clinical interests include root canal treatment, management of dental infections, TMJ management, occlusal therapy, laser-assisted treatments and full-mouth rehabilitation. With an emphasis on careful diagnosis, precision and patient comfort, he aims to preserve natural teeth while addressing the functional and restorative needs of each patient.',
      'Committed to continuous learning and the advancement of his clinical skills, Dr. Deep believes in personalised treatment planning that helps restore oral comfort, function and confidence in every smile.',
    ],
    image: '/images/Endodontist_Aundh.jpeg',
    icon: HeartPulse,
    page: 'root-canal-treatment',
  },
];

export default function ConsultantsPage() {
  const { navigate } = useNav();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50 pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        <div className="pointer-events-none absolute -right-32 -top-28 h-[30rem] w-[30rem] rounded-full bg-primary-200/35 blur-3xl" />
        <div className="container-page relative text-center">
          <Reveal className="mx-auto max-w-3xl">
            <span className="eyebrow">Our Consultants</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
              Specialist expertise, brought together for you.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-500 sm:text-xl">
              Our consultants add focused expertise to your care, working alongside the clinic team when your treatment benefits from a specialist perspective.
            </p>
          </Reveal>
        </div>
      </section>

      <Section eyebrow="Meet our consultants" title="The right specialist at the right stage" subtitle="Explore the areas of care supported by our consultant team." className="bg-ink-50">
        <Stagger className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
          {consultants.map((consultant) => {
            const Icon = consultant.icon;
            return (
              <StaggerItem key={consultant.name} className="h-full">
                <button
                  onClick={() => navigate(consultant.page)}
                  className="group flex h-full w-full flex-col rounded-3xl bg-white p-6 text-left shadow-soft ring-1 ring-ink-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                >
                  {consultant.image ? (
                    <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-primary-50 ring-1 ring-ink-100">
                      <img src={consultant.image} alt={consultant.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-gradient-to-br from-primary-50 via-white to-accent-50 text-primary-500 ring-1 ring-primary-100">
                      <Icon className="h-12 w-12" strokeWidth={1.4} />
                    </div>
                  )}
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-primary-600">{consultant.role}</p>
                  <h2 className="mt-2 text-xl font-bold text-ink-900">{consultant.name}</h2>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-ink-600">{consultant.text}</p>
                  <div className="mt-4 flex-1 space-y-3">
                    {consultant.bio.map((paragraph) => <p key={paragraph} className="text-sm leading-relaxed text-ink-500">{paragraph}</p>)}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-700">Explore this care <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </button>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Section>

      <Contact />
    </>
  );
}

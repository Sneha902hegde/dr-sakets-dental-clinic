export type DoctorProfileKey = 'saket' | 'sneha' | 'aheli' | 'deep' | 'maitreyee' | 'prajwal';

export type Affiliation = { name: string; role: string };

export type DoctorProfile = {
  key: DoctorProfileKey;
  name: string;
  role: string;
  image?: string;
  education?: { degree: string; institution: string }[];
  intro: string;
  introParagraphs?: string[];
  areas: string[];
  philosophy: string;
  researchNote?: string;
  affiliations?: Affiliation[];
  related: { label: string; page: string }[];
};

export const doctorProfiles: Record<DoctorProfileKey, DoctorProfile> = {
  saket: {
    key: 'saket',
    name: 'Dr. Saket Sai Rallabhandi',
    role: 'Orthodontist',
    image: '/images/Dr_Saket_Rallabhandi.webp',
    intro: 'Dr. Saket Rallabhandi is an orthodontist and smile designer focused on creating confident smiles through advanced orthodontics, innovation, compassionate care and evidence-based dentistry.',
    areas: ['Braces and orthodontics', 'Clear aligner therapy', 'Dentofacial orthopedics', 'Complex malocclusions', 'Cleft and surgical orthodontics', 'Digital smile planning'],
    philosophy: 'Every plan begins with understanding the patient’s goals, concerns and comfort. Treatment is explained clearly and planned around long-term oral health.',
    related: [{ label: 'Braces & Orthodontics', page: 'braces' }, { label: 'Clear Aligners', page: 'aligners' }],
  },
  sneha: {
    key: 'sneha',
    name: 'Dr. Sneha Hegde',
    role: 'MDS – Prosthodontics | Prosthodontist',
    image: '/images/Prosthodontist_in_Aundh.webp',
    education: [
      { degree: 'BDS', institution: 'SDM Dental College, Dharwad' },
      { degree: 'MDS – Prosthodontics', institution: 'Sri Hasanamba Dental College, Hassan' },
    ],
    intro: 'Dr. Sneha Hegde is a Prosthodontist with a keen interest in restoring smiles through comprehensive restorative and rehabilitative dentistry.',
    introParagraphs: [
      'She completed her Bachelor of Dental Surgery (BDS) from SDM Dental College, Dharwad, followed by her Master of Dental Surgery (MDS) from Sri Hasanamba Dental College, Hassan, specialising in Prosthodontics.',
      'Her clinical interests encompass the restoration and replacement of missing, damaged and compromised teeth. Her areas of practice include crowns and bridges, complete and partial dentures, implant-supported prosthetic restorations, aesthetic rehabilitation and full-mouth rehabilitation.',
      'She believes that successful prosthodontic treatment extends beyond replacing teeth. It involves restoring oral function, achieving aesthetic harmony and improving patient comfort through careful diagnosis, precision and individualised treatment planning.',
      'As part of a multidisciplinary dental team, she values collaboration between specialties to provide comprehensive and well-coordinated patient care.',
    ],
    areas: [
      'Fixed and Removable Prosthodontics',
      'Crowns and Bridges',
      'Complete and Partial Dentures',
      'Implant-Supported Prosthetic Restorations',
      'Aesthetic and Smile Rehabilitation',
      'Full-Mouth Rehabilitation',
      'Restoration of Worn and Damaged Teeth',
    ],
    philosophy: 'Successful prosthodontic treatment extends beyond replacing teeth — it involves restoring oral function, achieving aesthetic harmony and improving patient comfort through careful diagnosis, precision and individualised treatment planning.',
    researchNote:
      'Dr. Sneha Hegde has multiple publications to her credit, reflecting her involvement in academic research and her interest in contributing to the advancement of dental knowledge.',
    affiliations: [
      { name: 'Indian Prosthodontic Society (IPS)', role: 'Member' },
      { name: 'Indian Dental Association (IDA), Pune West Branch', role: 'Active Member' },
      { name: 'IDA Pune West Branch', role: 'Editor' },
    ],
    related: [{ label: 'Crowns & Bridges', page: 'crowns-and-bridges' }, { label: 'Dentures', page: 'dentures' }, { label: 'Full Mouth Rehabilitation', page: 'full-mouth-rehabilitation' }],
  },
  aheli: {
    key: 'aheli',
    name: 'Dr. Aheli Pal, MDS',
    role: 'Consultant Oral & Maxillofacial Surgeon | Dental Implantologist | Laser Dentistry Fellow',
    image: '/images/about/oral_surgeon_in_aundh,_nagras_road.webp',
    intro: 'Dr. Aheli Pal is a highly accomplished Oral and Maxillofacial Surgeon with over 5 years of extensive clinical and hospital-based surgical experience. Renowned for her precision, gentle approach and commitment to patient comfort, she leads oral surgery and dental implantology care at Dr. Saket’s Orthodontic and Multispeciality Dental Clinic.',
    introParagraphs: [
      'Dr. Aheli completed her Bachelor of Dental Surgery (BDS) from Manipal College of Dental Sciences, Manipal, followed by her Master of Dental Surgery (MDS) in Oral and Maxillofacial Surgery from Sharad Pawar Dental College, DMIMS.',
      'Furthering her commitment to minimally invasive, painless dentistry, she earned an international Fellowship in Laser Dentistry from the University of Genoa, Italy. She is also a certified Advanced Trauma Life Support (ATLS) provider and part of multiple emergency response teams across Pune.',
      'Beyond her clinical practice in Pune, Dr. Aheli is an internationally recognised specialist with active Specialist Oral & Maxillofacial Surgeon eligibility with the Dubai Health Authority (DHA).',
    ],
    areas: ['Painless wisdom tooth and impaction surgery', 'Advanced dental implantology', 'Surgical orthodontics and jaw alignment', 'Jaw cysts, biopsies and oral pathology', 'Laser-assisted oral surgery', 'TMJ and facial pain management'],
    philosophy: 'At Dr. Saket’s Clinic, Dr. Aheli believes surgical care should never feel intimidating. She explains every step clearly so patients experience safe, stress-free treatment and a smooth recovery.',
    researchNote: 'Dr. Aheli has authored over 9 peer-reviewed research publications in national and international medical journals and regularly speaks at scientific conferences. She holds a Registered Design Patent with the Government of India for a Single Piece Hybrid Dental Implant and a registered copyright for a Comprehensive TMJ Assessment Proforma.',
    related: [{ label: 'Wisdom Tooth Removal', page: 'wisdom-tooth-removal' }, { label: 'Dental Implants', page: 'dental-implants' }],
  },
  deep: {
    key: 'deep',
    name: 'Dr. Deep Shah',
    role: 'Consultant Endodontist',
    image: '/images/Endodontist_Aundh.webp',
    intro: 'Dr. Deep Shah is a Consultant Endodontist dedicated to the diagnosis and treatment of conditions affecting the dental pulp and surrounding tissues.',
    introParagraphs: [
      'He completed his BDS from KLE Dental College, Belgaum, followed by his MDS from Coorg Dental College, specialising in Conservative Dentistry and Endodontics.',
      'With an emphasis on careful diagnosis, precision and patient comfort, he aims to preserve natural teeth while addressing the functional and restorative needs of each patient.',
    ],
    areas: ['Root canal treatment', 'Management of dental infections', 'TMJ management', 'Occlusal therapy', 'Laser-assisted treatments', 'Full-mouth rehabilitation'],
    philosophy: 'Committed to continuous learning and the advancement of his clinical skills, Dr. Deep believes in personalised treatment planning that helps restore oral comfort, function and confidence in every smile.',
    related: [{ label: 'Root Canal Treatment', page: 'root-canal-treatment' }, { label: 'Full Mouth Rehabilitation', page: 'full-mouth-rehabilitation' }],
  },
  maitreyee: {
    key: 'maitreyee',
    name: 'Dr. Maitreyee Bhosle Shah',
    role: 'Consultant Paediatric Dentist & Laser Specialist',
    image: '/images/Pedodontist_Aundh.webp',
    intro: 'Dr. Maitreyee Bhosle Shah is a Paediatric Dentist and Laser Specialist dedicated to gentle, preventive and growth-focused dental care for infants, children and adolescents.',
    introParagraphs: [
      'She completed her BDS from KLE Dental College, Belagavi, and her MDS in Paediatric Dentistry from Rajiv Gandhi University of Health Sciences, Bengaluru.',
      'Her clinical approach emphasises early intervention, preventive dentistry and the evaluation of oral habits and breathing patterns to support healthy oral and craniofacial development.',
      'With expertise in paediatric dental laser applications, she provides minimally invasive care, including assessment and treatment of infant tongue-tie when clinically indicated. She also incorporates photobiomodulation (PBM) and photodynamic therapy (PDT) into selected treatment protocols to support tissue healing and patient comfort.',
    ],
    areas: ['Preventive paediatric dentistry', 'Early intervention', 'Oral habits and breathing pattern evaluation', 'Paediatric dental laser applications', 'Infant tongue-tie assessment and treatment', 'Photobiomodulation and photodynamic therapy'],
    philosophy: 'Dr. Maitreyee’s care is designed to make dental treatment gentle, understandable and supportive of healthy development at every stage of childhood.',
    related: [{ label: 'Pediatric Dentistry', page: 'pediatric-dentistry' }, { label: 'Preventive Dentistry', page: 'preventive-dentistry' }],
  },
  prajwal: {
    key: 'prajwal',
    name: 'Dr. Prajwal Sonawane',
    role: 'Consultant Paediatric Dentist',
    image: '/images/pedontontist_in_Aundh.webp',
    intro: 'Dr. Prajwal Sonawane is a Consultant Paediatric Dentist dedicated to building healthy, cavity-free smiles and positive dental experiences for children from infancy through adolescence.',
    introParagraphs: [
      'Holding a BDS from Maharashtra University of Health Sciences (MUHS) and an MDS in Paediatric & Preventive Dentistry from Pravara Institute of Medical Sciences, he combines specialised clinical training with a calm, child-friendly approach.',
      'Practising across Pune, PCMC and nearby regions as a visiting paediatric dental consultant, Dr. Prajwal focuses on prevention, minimally invasive care and timely treatment that supports healthy smiles as children grow.',
    ],
    areas: ['Preventive paediatric dentistry', 'Minimally invasive treatment for early decay', 'Management of white spot lesions', 'Preventive and interceptive orthodontic treatment', 'Root canal treatment for milk teeth', 'Crowns and restorative care for primary teeth'],
    philosophy: 'Dr. Prajwal believes that early, gentle and preventive care can help children grow up with healthier teeth and a positive relationship with dental visits.',
    related: [{ label: 'Pediatric Dentistry', page: 'pediatric-dentistry' }, { label: 'Preventive Dentistry', page: 'preventive-dentistry' }],
  },
};

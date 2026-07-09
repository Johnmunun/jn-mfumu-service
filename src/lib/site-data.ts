export const company = {
  name: "JN MFUMU SERVICE",
  slogan: "Votre partenaire de confiance pour les services professionnels.",
  email: "jnmfumuservice@gmail.com",
  address: "Kolwezi, République Démocratique du Congo",
  whatsapp: "243810081245",
  mapEmbed:
    "https://maps.google.com/maps?q=Kolwezi,+R%C3%A9publique+D%C3%A9mocratique+du+Congo&t=&z=13&ie=UTF8&iwloc=&output=embed",
  socials: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
};

export const phones = [
  "+243 810 081 245",
  "+243 997 012 487",
  "+243 981 448 062",
];

export const valueItems = [
  { label: "Discipline" },
  { label: "Excellence" },
  { label: "Confiance" },
  { label: "Professionnalisme" },
];

export const stats = [
  { value: "5+", label: "Années d'expérience" },
  { value: "200+", label: "Clients satisfaits" },
  { value: "100+", label: "Événements organisés" },
  { value: "50+", label: "Agents qualifiés" },
];

export const about = {
  who:
    "JN MFUMU SERVICE est une entreprise multiservices spécialisée dans l'accompagnement des particuliers, des entreprises et des organisations à travers des prestations professionnelles et diversifiées.",
  mission:
    "Offrir des services fiables, structurés et de qualité pour répondre aux besoins opérationnels, éducatifs, sécuritaires et événementiels de nos clients.",
  vision:
    "Devenir une référence en RDC dans la prestation multiservices, reconnue pour son professionnalisme, sa rigueur et sa capacité d'adaptation.",
  objectives: [
    "Renforcer la présence numérique et l'image de marque de l'entreprise.",
    "Proposer des prestations adaptées à chaque secteur d'activité.",
    "Garantir une satisfaction client durable grâce à l'excellence opérationnelle.",
    "Développer des partenariats durables avec entreprises, institutions et particuliers.",
  ],
};

export const images = {
  hero:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
  about:
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  servicesHero:
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
  security:
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
  education:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
  events:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
};

export const serviceImages: Record<string, string> = {
  preceptorat: images.education,
  "couverture-mediatique":
    "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
  gardiennage: images.security,
  "securite-evenementielle": images.security,
  "organisation-evenements": images.events,
  "disposition-enseignants": images.education,
  "femmes-de-menage":
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
  protocolat:
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
  "service-traiteur":
    "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80",
};

export const heroFeatures = [
  {
    title: "Comment ça marche ?",
    description: "Un processus clair, de la demande à la livraison.",
    image: images.about,
    highlight: true,
  },
  {
    title: "Sécurité & Gardiennage",
    description: "Protection professionnelle des personnes et des sites.",
    slug: "gardiennage",
  },
  {
    title: "Organisation d'événements",
    description: "Planification et exécution sans faille.",
    slug: "organisation-evenements",
  },
  {
    title: "Préceptorat",
    description: "Accompagnement éducatif personnalisé.",
    slug: "preceptorat",
  },
];

export type ServiceItem = {
  slug: string;
  title: string;
  description: string;
};

export const services: ServiceItem[] = [
  {
    slug: "preceptorat",
    title: "Préceptorat",
    description:
      "Accompagnement scolaire, cours particuliers et suivi éducatif.",
  },
  {
    slug: "couverture-mediatique",
    title: "Couverture Médiatique",
    description:
      "Photographie, vidéo, retransmission et communication événementielle.",
  },
  {
    slug: "gardiennage",
    title: "Gardiennage à domicile et industriel",
    description:
      "Protection des résidences, entreprises et sites industriels.",
  },
  {
    slug: "securite-evenementielle",
    title: "Sécurité et protection individuelle et événementielle",
    description: "Agents de sécurité pour personnes et événements.",
  },
  {
    slug: "organisation-evenements",
    title: "Organisation des Événements",
    description: "Organisation complète de cérémonies et événements.",
  },
  {
    slug: "disposition-enseignants",
    title: "Disposition des Enseignants",
    description: "Mise à disposition d'enseignants qualifiés.",
  },
  {
    slug: "femmes-de-menage",
    title: "Femmes de ménage",
    description: "Services de nettoyage et entretien domestique.",
  },
  {
    slug: "protocolat",
    title: "Protocolat",
    description: "Gestion protocolaire et accueil lors des événements.",
  },
  {
    slug: "service-traiteur",
    title: "Service Traiteur",
    description:
      "Préparation et service de repas pour tout type d'événement.",
  },
];

export const gallery = [
  {
    title: "Événements",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Sécurité",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Préceptorat",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Service traiteur",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Couverture médiatique",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Protocolat",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
  },
];

export type TestimonialNameColor = "black" | "blue" | "red";

export const testimonialNameColors: Record<TestimonialNameColor, string> = {
  black: "text-slate-900",
  blue: "text-brand-blue",
  red: "text-brand-red",
};

export const testimonials = [
  {
    name: "Monsieur Cyrille",
    role: "Client satisfait",
    text: "Une équipe professionnelle et réactive. Le service de mise à disposition d'enseignants a parfaitement répondu à nos besoins.",
    rating: 5,
    nameColor: "black" as const,
  },
  {
    name: "Ir Hiram KIBINDA",
    role: "Client professionnel",
    text: "JN MFUMU SERVICE a assuré la sécurité de notre événement corporate avec sérieux et discipline. Nous recommandons vivement.",
    rating: 5,
    nameColor: "blue" as const,
  },
  {
    name: "Gestionnaire Hulda KIBUTO",
    role: "Cliente satisfaite",
    text: "Organisation impeccable, protocolat soigné et traiteur de qualité. Un partenaire de confiance pour nos cérémonies.",
    rating: 5,
    nameColor: "red" as const,
  },
];

export const headerNavItems = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const navItems = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Galerie", href: "/galerie" },
  { label: "Témoignages", href: "/temoignages" },
  { label: "Devis", href: "/devis" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Galerie", href: "/galerie" },
  { label: "Contact", href: "/contact" },
];

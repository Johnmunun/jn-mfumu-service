import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Camera,
  ChefHat,
  Globe,
  GraduationCap,
  Handshake,
  Link2,
  PartyPopper,
  Share2,
  Shield,
  Sparkles,
  Target,
  UserCheck,
  Users,
  UtensilsCrossed,
  Video,
  type LucideIcon,
} from "lucide-react";

export const serviceIcons: Record<string, LucideIcon> = {
  preceptorat: BookOpen,
  "couverture-mediatique": Video,
  gardiennage: Shield,
  "securite-evenementielle": Users,
  "organisation-evenements": PartyPopper,
  "disposition-enseignants": GraduationCap,
  "femmes-de-menage": Sparkles,
  protocolat: UtensilsCrossed,
  "service-traiteur": ChefHat,
};

export const valueIcons: Record<string, LucideIcon> = {
  Discipline: Target,
  Excellence: Award,
  Confiance: Handshake,
  Professionnalisme: Briefcase,
};

export const statIcons: Record<string, LucideIcon> = {
  "Années d'expérience": Calendar,
  "Clients satisfaits": Users,
  "Événements organisés": PartyPopper,
  "Agents qualifiés": UserCheck,
};

export const galleryIcons: Record<string, LucideIcon> = {
  Événements: PartyPopper,
  Sécurité: Shield,
  Préceptorat: BookOpen,
  "Service traiteur": ChefHat,
  "Couverture médiatique": Camera,
  Protocolat: UtensilsCrossed,
};

export const socialIcons: Record<string, LucideIcon> = {
  Facebook: Share2,
  Instagram: Globe,
  LinkedIn: Link2,
};

export const BRAND = {
  name: 'HEDIMA IMMOBILIER SERVICE',
  shortName: 'HEDIMA',
  slogan: 'L’excellence et la sérénité au service de votre quotidien.',
  tagline: 'Votre partenaire immobilier global en Côte d’Ivoire',
  phone: '+225 0768118009',
  phoneHref: 'tel:+2250768118009',
  whatsappHref: 'https://wa.me/2250768118009',
  email: 'servicecommercial@hedima.net',
  emailHref: 'mailto:servicecommercial@hedima.net',
  location: 'Cocody Abidjan, Côte d’Ivoire',
  activity:
    'Gestion locative, conciergerie privée et approvisionnement chantier en Côte d’Ivoire.',
  values: ['Interlocuteur unique', 'Réactivité et fiabilité', 'Transparence'],
  logo: {
    default: '/logo/Logo.png',
    light: '/logo/hedima-logo-light.png',
    mark: '/images/symbole-hedima.png',
  },
}

export const NAV_LINKS = [
  { label: 'Accueil', to: '/' },
  { label: 'Nos services', to: '/services' },
  { label: 'À propos', to: '/a-propos' },
  { label: 'Contact', to: '/contact' },
]

export const FOOTER_SERVICES = [
  { label: 'Gestion locative', to: '/services#gestion-locative' },
  { label: 'Conciergerie privée', to: '/services#conciergerie' },
  { label: 'Approvisionnement chantier', to: '/services#approvisionnement-chantier' },
]

export const SERVICE_OPTIONS = [
  { value: '', label: 'Sélectionnez un service' },
  { value: 'gestion-locative', label: 'Gestion locative' },
  { value: 'conciergerie', label: 'Conciergerie privée' },
  { value: 'approvisionnement-chantier', label: 'Approvisionnement & rénovation chantier' },
  { value: 'autre', label: 'Autre demande' },
]

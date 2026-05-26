// ─── PALETTE ───────────────────────────────────────────────────────────────
export const COLORS = {
  background: "#F8FAFC",
  surface: "#FFFFFF",
  primary: "#2563EB",
  secondary: "#7C3AED",
  accentGlow: "#06B6D4",
  textPrimary: "#0F172A",
  textSecondary: "#64748B",
  border: "#E2E8F0",
  hover: "#1D4ED8",
} as const;

// ─── NAV ────────────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Fonctionnalités", href: "#features" },
  { label: "Comment ça fonctionne", href: "#how-it-works" },
  { label: "Fournisseurs", href: "#providers" },
  { label: "Tarification", href: "#pricing" },
  { label: "Contactez-nous", href: "#contact" },
] as const;

// ─── HERO ───────────────────────────────────────────────────────────────────
export const HERO = {
  badge: "API unifiée Mobile Money",
  title: "La seule API unifiée pour tous les opérateurs Mobile Money",
  titleHighlight: "à Madagascar.",
  description:
    "Offrez plus de choix à vos clients : intégrez Airtel Money, MVola, Orange Money en un seul point d'accès, rapide et sécurisé. Sandbox gratuit inclus.",
  ctaPrimary: { label: "Commencez dès aujourd'hui", href: "#try-now" },
  ctaSecondary: { label: "Comment ça fonctionne", href: "#how-it-works" },
  stats: [
    { value: "+30%", label: "Taux de réussite" },
    { value: "3", label: "Opérateurs intégrés" },
    { value: "< 1h", label: "Délai Enterprise" },
  ],
  trustedBy: [
    { name: "DUERP en ligne", logo: "/img/duerp-logo-dark.png", href: "https://duerp-enligne.com" },
    { name: "Varotra MG", logo: "/img/varotra-logo.png", href: "https://varotra.mg" },
    { name: "Speedtourism", logo: "/img/st-logo.png", href: "https://speedtourism.fr" },
  ],
} as const;

// ─── FEATURES ───────────────────────────────────────────────────────────────
export const FEATURES = [
  {
    icon: "⚡",
    title: "Intégration rapide",
    description:
      "Documentation API claire et complète + Sandbox gratuit pour tester et intégrer rapidement.",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    icon: "👛",
    title: "Multi-portefeuilles",
    description:
      "Adapté aux apps grand public comme aux plateformes B2B : créez plusieurs portefeuilles, centralisez la gestion.",
    gradient: "from-violet-500 to-purple-400",
  },
  {
    icon: "🛡️",
    title: "Sécurité avancée",
    description:
      "Système avancé de détection de fraude et processus de résolution transparent en cas de litige.",
    gradient: "from-cyan-500 to-blue-400",
  },
  {
    icon: "📊",
    title: "Tableau de bord analytique",
    description:
      "Insights précieux sur vos habitudes de paiement. Optimisez votre stratégie tarifaire grâce aux données.",
    gradient: "from-blue-600 to-violet-500",
  },
  {
    icon: "💬",
    title: "Support réactif",
    description:
      "Équipe d'assistance disponible aux heures ouvrables pour vous accompagner rapidement.",
    gradient: "from-cyan-400 to-teal-400",
  },
  {
    icon: "🔗",
    title: "API unifiée",
    description:
      "Un seul point d'accès pour Airtel Money, MVola et Orange Money. Simple, propre, performant.",
    gradient: "from-violet-600 to-blue-500",
  },
] as const;

// ─── HOW IT WORKS ────────────────────────────────────────────────────────────
export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Obtenez votre accès",
    description:
      "Contactez-nous et profitez de votre tableau de bord développeur avec accès sandbox immédiat.",
  },
  {
    step: "02",
    title: "Intégrez notre API",
    description:
      "Utilisez notre API bien documentée pour intégrer les paiements à votre plateforme en 1 à 3 jours.",
  },
  {
    step: "03",
    title: "Mettez en ligne",
    description:
      "Après les tests, passez en production et commencez à accepter de vrais paiements Mobile Money.",
  },
] as const;

// ─── PROVIDERS ───────────────────────────────────────────────────────────────
export const PROVIDERS = [
  {
    name: "Airtel Money",
    logo: "https://efaina.com/img/airtelmoney-removebg-preview.png",
    color: "#E40000",
    description: "Réseau Airtel Madagascar",
  },
  {
    name: "MVola",
    logo: "https://efaina.com/img/MVola_brand_new_vert-04.png",
    color: "#E00B24",
    description: "Réseau Telma Madagascar",
  },
  {
    name: "Orange Money",
    logo: "https://efaina.com/img/170421-logo_payer_OM-03_OK.JPG",
    color: "#FF6600",
    description: "Réseau Orange Madagascar",
  },
] as const;

// ─── PRICING ─────────────────────────────────────────────────────────────────
export const PRICING_PLANS = [
  {
    name: "Standard",
    rate: "2,5%",
    rateLabel: "par transaction réussie",
    popular: false,
    features: [
      "Frais de tenu de compte : 11 000 MGA/mois",
      "Frais d'adhésion : 200 000 MGA",
      "Support basique",
      "Règlement standard (tous les mardis)",
      "1 wallet",
    ],
    cta: { label: "Choisir Standard", href: "#try-now" },
  },
  {
    name: "Premium",
    rate: "2,3%",
    rateLabel: "par transaction réussie",
    popular: true,
    features: [
      "Frais de tenu de compte : 15 000 MGA/mois",
      "Frais d'adhésion : 300 000 MGA",
      "Support prioritaire",
      "Règlement accéléré (< 24h)",
      "5 wallets",
    ],
    cta: { label: "Choisir Premium", href: "#try-now" },
  },
  {
    name: "Enterprise",
    rate: "Sur mesure",
    rateLabel: "remises sur volume personnalisées",
    popular: false,
    features: [
      "Support dédié 24h/24 et 7j/7",
      "Règlements en moins d'une heure",
      "Nombre de wallets personnalisable",
      "Analyses avancées",
    ],
    cta: { label: "Nous contacter", href: "#contact" },
  },
] as const;

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    quote:
      "Le tableau de bord analytique nous offre des insights précieux sur nos habitudes de paiement. Nous avons optimisé notre stratégie tarifaire grâce à ces données.",
    name: "Dorence RASOANAIVO",
    role: "Gérante, Gestion Invest",
    avatar: "/img/Mme_Rasoanaivo.jpg",
  },
  {
    quote:
      "Nos taux de réussite des transactions ont augmenté de 30% après être passés à Efaina. Le support multi-fournisseurs nous permet de servir tous nos clients.",
    name: "Hasina OLIVIER",
    role: "DG, Speedtourism",
    avatar: "/img/M_Olivier.jpg",
  },
  {
    quote:
      "L'API s'est intégrée parfaitement à notre système, et nous avons pu activer les paiements mobile money en un éclair, grâce à un support disponible et performant.",
    name: "Lovatiana RASAMIMANANA",
    role: "Chef de S. Informatique, DuerpEnLigne",
    avatar: "/img/M_Fy.webp",
  },
] as const;

// ─── FAQ ─────────────────────────────────────────────────────────────────────
export const FAQ_ITEMS = [
  {
    question: "Quels pays supportez-vous ?",
    answer:
      "Nous supportons actuellement les paiements mobile money exclusivement à Madagascar, avec les principaux fournisseurs locaux : Airtel Money, MVola et Orange Money. Notre service est optimisé pour le marché malgache.",
  },
  {
    question: "Combien de temps prend l'intégration ?",
    answer:
      "La majorité de nos clients terminent l'intégration en 1 à 3 jours. Notre API bien documentée rend le processus simple et rapide. Pour les cas complexes, notre équipe technique est disponible pour vous accompagner.",
  },
  {
    question: "Quelle est la différence entre les délais de règlement ?",
    answer:
      "Le règlement standard transfère les fonds chaque mardi. Le règlement accéléré (< 24h) le fait le jour ouvré suivant. Le règlement Enterprise transfère les fonds en moins d'une heure.",
  },
  {
    question: "Comment gérez-vous les rétrofacturations ?",
    answer:
      "Notre système avancé de détection de fraude minimise les rétrofacturations. En cas de litige, nous proposons un processus de résolution transparent avec toute la documentation nécessaire.",
  },
  {
    question: "Que faire si une transaction échoue ?",
    answer:
      "Contactez immédiatement le support Efaina par email ou téléphone avec la référence de la transaction. Efaina analysera le problème et proposera un avoir sur le compte si applicable.",
  },
  {
    question: "Puis-je utiliser plusieurs fournisseurs Mobile Money ?",
    answer:
      "Oui. Notre API unifiée vous permet d'accepter Airtel Money, MVola et Orange Money via une seule intégration. Activez tous les fournisseurs ou sélectionnez-en selon vos besoins.",
  },
] as const;

// ─── CONTACT ─────────────────────────────────────────────────────────────────
export const CONTACT = {
  email: "contact@efaina.com",
  phones: ["+261 33 73 999 81", "+261 34 83 725 30", "+261 37 55 992 49"],
  address: "Immeuble BOA, Ambanidia, Antananarivo 101, Madagascar",
  social: {
    facebook: "https://web.facebook.com/people/Efaina/61581803733707/",
  },
} as const;

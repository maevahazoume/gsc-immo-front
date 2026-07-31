// Données de démonstration pour GSC IMMO BENIN

export interface Property {
  id: string;
  reference: string;
  title: string;
  slug: string;
  description: string;
  type: "villa" | "maison" | "appartement" | "terrain" | "bureau" | "commerce";
  transaction: "vente" | "location";
  price: number;
  surface: number;
  bedrooms: number;
  bathrooms: number;
  city: string;
  neighborhood: string;
  address: string;
  lat: number;
  lng: number;
  images: string[];
  features: string[];
  isVerified: boolean;
  isPremium: boolean;
  isNew: boolean;
  agency: {
    name: string;
    avatar: string;
    verified: boolean;
  };
  publishedAt: string;
}

export const CITIES = [
  { name: "Cotonou", slug: "cotonou", count: 1247, image: "https://images.unsplash.com/photo-1580237072617-771c3ecc4a24?w=800" },
  { name: "Porto-Novo", slug: "porto-novo", count: 543, image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800" },
  { name: "Abomey-Calavi", slug: "abomey-calavi", count: 891, image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800" },
  { name: "Parakou", slug: "parakou", count: 312, image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800" },
  { name: "Bohicon", slug: "bohicon", count: 187, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800" },
  { name: "Djougou", slug: "djougou", count: 124, image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800" },
];

export const NEIGHBORHOODS = [
  "Fidjrossè", "Cadjèhoun", "Akpakpa", "Gbégamey", "Cocotomey",
  "Godomey", "Calavi Centre", "Zogbo", "Vodjè", "Haie Vive",
  "Cotonou Centre", "Ganhi", "Zongo", "Missèbo", "Sègbèya",
];

export const PROPERTIES: Property[] = [
  {
    id: "1",
    reference: "GSC-2026-001",
    title: "Villa moderne 4 chambres avec piscine",
    slug: "villa-moderne-4-chambres-piscine-fidjrosse",
    description: "Magnifique villa contemporaine de 350m² située dans le prestigieux quartier de Fidjrossè à Cotonou. Cette propriété d'exception offre 4 chambres spacieuses, un salon lumineux, une cuisine américaine équipée, une piscine privée, un jardin paysager et un garage double.",
    type: "villa",
    transaction: "vente",
    price: 285000000,
    surface: 350,
    bedrooms: 4,
    bathrooms: 3,
    city: "Cotonou",
    neighborhood: "Fidjrossè",
    address: "Rue 12.045, Fidjrossè Plage",
    lat: 6.3654,
    lng: 2.4183,
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    ],
    features: ["Piscine", "Garage", "Climatisation", "Sécurité 24/7", "Jardin", "Terrasse"],
    isVerified: true,
    isPremium: true,
    isNew: true,
    agency: { name: "Prestige Immobilier", avatar: "https://ui-avatars.com/api/?name=PI&background=0A2540&color=D4A574", verified: true },
    publishedAt: "2026-07-15",
  },
  {
    id: "2",
    reference: "GSC-2026-002",
    title: "Appartement F3 meublé haut standing",
    slug: "appartement-f3-meuble-cadjehoun",
    description: "Appartement F3 entièrement meublé au 5ème étage d'une résidence sécurisée à Cadjèhoun. Vue imprenable sur la ville, cuisine équipée, 2 chambres avec dressing, salle de bain moderne. Idéal expatrié.",
    type: "appartement",
    transaction: "location",
    price: 450000,
    surface: 95,
    bedrooms: 2,
    bathrooms: 2,
    city: "Cotonou",
    neighborhood: "Cadjèhoun",
    address: "Boulevard de la Marina",
    lat: 6.3703,
    lng: 2.3912,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200",
    ],
    features: ["Meublé", "Ascenseur", "Climatisation", "Internet", "Sécurité", "Balcon"],
    isVerified: true,
    isPremium: false,
    isNew: true,
    agency: { name: "Cotonou Immo Pro", avatar: "https://ui-avatars.com/api/?name=CIP&background=D4A574&color=0A2540", verified: true },
    publishedAt: "2026-07-14",
  },
  {
    id: "3",
    reference: "GSC-2026-003",
    title: "Terrain 800m² titré à Calavi",
    slug: "terrain-800m2-titre-calavi",
    description: "Grand terrain de 800m² entièrement titré et clôturé situé à Abomey-Calavi. Zone en pleine expansion, à 5 min de l'université. Papiers en règle, prêt à construire.",
    type: "terrain",
    transaction: "vente",
    price: 45000000,
    surface: 800,
    bedrooms: 0,
    bathrooms: 0,
    city: "Abomey-Calavi",
    neighborhood: "Calavi Centre",
    address: "Zone universitaire",
    lat: 6.4489,
    lng: 2.3554,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200",
    ],
    features: ["Titre foncier", "Clôturé", "Accessible", "Eau", "Électricité"],
    isVerified: true,
    isPremium: false,
    isNew: false,
    agency: { name: "Terra Bénin", avatar: "https://ui-avatars.com/api/?name=TB&background=0A2540&color=D4A574", verified: true },
    publishedAt: "2026-07-10",
  },
  {
    id: "4",
    reference: "GSC-2026-004",
    title: "Maison familiale 5 chambres jardin",
    slug: "maison-familiale-5-chambres-akpakpa",
    description: "Maison familiale spacieuse de 220m² à Akpakpa. 5 chambres, 2 salons, cuisine, buanderie, grand jardin, garage 2 voitures. Quartier calme et résidentiel.",
    type: "maison",
    transaction: "vente",
    price: 125000000,
    surface: 220,
    bedrooms: 5,
    bathrooms: 3,
    city: "Cotonou",
    neighborhood: "Akpakpa",
    address: "Akpakpa Centre",
    lat: 6.3527,
    lng: 2.4463,
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200",
    ],
    features: ["Jardin", "Garage double", "Climatisation", "Cuisine équipée"],
    isVerified: true,
    isPremium: true,
    isNew: false,
    agency: { name: "Bénin Habitat", avatar: "https://ui-avatars.com/api/?name=BH&background=D4A574&color=0A2540", verified: true },
    publishedAt: "2026-07-08",
  },
  {
    id: "5",
    reference: "GSC-2026-005",
    title: "Bureau moderne 150m² Ganhi",
    slug: "bureau-moderne-150m2-ganhi",
    description: "Espace de bureau moderne au cœur de Ganhi, quartier d'affaires de Cotonou. 150m², open space + 3 bureaux privés + salle de réunion. Fibre optique, climatisation centrale.",
    type: "bureau",
    transaction: "location",
    price: 850000,
    surface: 150,
    bedrooms: 0,
    bathrooms: 2,
    city: "Cotonou",
    neighborhood: "Ganhi",
    address: "Avenue Steinmetz, Ganhi",
    lat: 6.3548,
    lng: 2.4321,
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
    ],
    features: ["Fibre optique", "Climatisation", "Parking", "Sécurité 24/7", "Ascenseur"],
    isVerified: true,
    isPremium: true,
    isNew: true,
    agency: { name: "Business Space Bénin", avatar: "https://ui-avatars.com/api/?name=BSB&background=0A2540&color=D4A574", verified: true },
    publishedAt: "2026-07-12",
  },
  {
    id: "6",
    reference: "GSC-2026-006",
    title: "Villa contemporaine avec vue mer",
    slug: "villa-contemporaine-vue-mer-cotonou",
    description: "Villa d'architecte de 420m² face à l'océan atlantique. 5 chambres suites, piscine à débordement, spa, salle de sport, cinéma privé. Le luxe absolu.",
    type: "villa",
    transaction: "vente",
    price: 750000000,
    surface: 420,
    bedrooms: 5,
    bathrooms: 5,
    city: "Cotonou",
    neighborhood: "Fidjrossè",
    address: "Route des Pêches",
    lat: 6.3421,
    lng: 2.3987,
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
    ],
    features: ["Vue mer", "Piscine à débordement", "Spa", "Salle de sport", "Cinéma", "Domotique"],
    isVerified: true,
    isPremium: true,
    isNew: true,
    agency: { name: "Prestige Immobilier", avatar: "https://ui-avatars.com/api/?name=PI&background=0A2540&color=D4A574", verified: true },
    publishedAt: "2026-07-17",
  },
  {
    id: "7",
    reference: "GSC-2026-007",
    title: "Studio meublé étudiant Calavi",
    slug: "studio-meuble-etudiant-calavi",
    description: "Studio meublé de 25m² proche de l'université d'Abomey-Calavi. Idéal étudiant. Lit, bureau, kitchenette, salle d'eau, wifi inclus.",
    type: "appartement",
    transaction: "location",
    price: 85000,
    surface: 25,
    bedrooms: 1,
    bathrooms: 1,
    city: "Abomey-Calavi",
    neighborhood: "Calavi Centre",
    address: "Résidence Universitaire",
    lat: 6.4501,
    lng: 2.3612,
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
    ],
    features: ["Meublé", "Wifi", "Sécurité", "Proche université"],
    isVerified: true,
    isPremium: false,
    isNew: true,
    agency: { name: "Student Living", avatar: "https://ui-avatars.com/api/?name=SL&background=D4A574&color=0A2540", verified: true },
    publishedAt: "2026-07-16",
  },
  {
    id: "8",
    reference: "GSC-2026-008",
    title: "Local commercial pied d'immeuble",
    slug: "local-commercial-pied-immeuble-porto-novo",
    description: "Local commercial de 80m² en pied d'immeuble à Porto-Novo. Grande vitrine, forte visibilité, quartier passant. Idéal boutique, restaurant, agence.",
    type: "commerce",
    transaction: "location",
    price: 350000,
    surface: 80,
    bedrooms: 0,
    bathrooms: 1,
    city: "Porto-Novo",
    neighborhood: "Centre-ville",
    address: "Avenue Jean-Bayol",
    lat: 6.4969,
    lng: 2.6289,
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
      "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=1200",
    ],
    features: ["Vitrine", "Climatisation", "Sanitaires", "Réserve"],
    isVerified: true,
    isPremium: false,
    isNew: false,
    agency: { name: "Porto-Novo Immo", avatar: "https://ui-avatars.com/api/?name=PNI&background=0A2540&color=D4A574", verified: true },
    publishedAt: "2026-07-05",
  },
];

export const AGENCIES = [
  { id: 1, name: "Prestige Immobilier", logo: "https://ui-avatars.com/api/?name=PI&background=0A2540&color=D4A574&size=200", properties: 87, verified: true, city: "Cotonou" },
  { id: 2, name: "Cotonou Immo Pro", logo: "https://ui-avatars.com/api/?name=CIP&background=D4A574&color=0A2540&size=200", properties: 54, verified: true, city: "Cotonou" },
  { id: 3, name: "Terra Bénin", logo: "https://ui-avatars.com/api/?name=TB&background=0A2540&color=D4A574&size=200", properties: 42, verified: true, city: "Abomey-Calavi" },
  { id: 4, name: "Bénin Habitat", logo: "https://ui-avatars.com/api/?name=BH&background=D4A574&color=0A2540&size=200", properties: 39, verified: true, city: "Cotonou" },
  { id: 5, name: "Business Space Bénin", logo: "https://ui-avatars.com/api/?name=BSB&background=0A2540&color=D4A574&size=200", properties: 28, verified: true, city: "Cotonou" },
  { id: 6, name: "Porto-Novo Immo", logo: "https://ui-avatars.com/api/?name=PNI&background=D4A574&color=0A2540&size=200", properties: 21, verified: true, city: "Porto-Novo" },
];

export const STATS = [
  { label: "Biens disponibles", value: "15 400+" },
  { label: "Agences vérifiées", value: "520+" },
  { label: "Utilisateurs actifs", value: "48 000+" },
  { label: "Villes couvertes", value: "24" },
];

export const BLOG_POSTS = [
  {
    id: 1,
    title: "Comment investir dans l'immobilier au Bénin en 2026",
    slug: "investir-immobilier-benin-2026",
    excerpt: "Guide complet pour réussir votre investissement immobilier au Bénin cette année. Zones porteuses, rendement, fiscalité...",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800",
    category: "Investissement",
    date: "15 juillet 2026",
    author: "Kokou Adjovi",
  },
  {
    id: 2,
    title: "Les 5 quartiers les plus recherchés à Cotonou",
    slug: "quartiers-recherches-cotonou",
    excerpt: "Découvrez le top 5 des quartiers de Cotonou qui attirent le plus d'acheteurs et locataires en 2026.",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800",
    category: "Guide",
    date: "10 juillet 2026",
    author: "Aïssatou Ba",
  },
  {
    id: 3,
    title: "Titre foncier au Bénin : tout ce qu'il faut savoir",
    slug: "titre-foncier-benin",
    excerpt: "Le guide ultime pour comprendre les démarches d'obtention et de vérification d'un titre foncier au Bénin.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
    category: "Juridique",
    date: "5 juillet 2026",
    author: "Marius Houngbédji",
  },
];

import artisanCraftAsset from "@/assets/artisan-craft.png.asset.json";
import fortMiniatureAsset from "@/assets/fort-miniature.png.asset.json";
import heritageMuralAsset from "@/assets/heritage-mural.png.asset.json";
import marathaSwordAsset from "@/assets/maratha-sword.png.asset.json";
import rudraHeroAsset from "@/assets/rudra-hero.png.asset.json";
import shivajiBustAsset from "@/assets/shivaji-bust.png.asset.json";

export const RUDRA_IMAGES = {
  artisanCraft: artisanCraftAsset.url,
  fortMiniature: fortMiniatureAsset.url,
  heritageMural: heritageMuralAsset.url,
  marathaSword: marathaSwordAsset.url,
  rudraHero: rudraHeroAsset.url,
  shivajiBust: shivajiBustAsset.url,
  coronationSculpture: "/images/coronation-sculpture.jpg",
  warriorSculpture: "/images/warrior-sculpture.jpg",
  royalEmblemPlaque: "/images/royal-emblem-plaque.jpg",
  bespokeInstallation: "/images/bespoke-installation.jpg",
  pratapgadEquestrian: "/images/pratapgad-equestrian.jpg",
  raigadThroneReplica: "/images/raigad-throne-replica.jpg",
  sindhudurgDiorama: "/images/sindhudurg-diorama.jpg",
  waghNakhReplica: "/images/wagh-nakh-replica.jpg",
  dhalDandpattaSet: "/images/dhal-dandpatta-set.jpg",
  ashtapradhanMural: "/images/ashtapradhan-mural.jpg",
  collectionStatues: "/images/collection-statues.jpg",
  collectionReplicas: "/images/collection-replicas.jpg",
  collectionWeaponry: "/images/collection-weaponry.jpg",
  collectionMurals: "/images/collection-murals.jpg",
  collectionSculptures: "/images/collection-sculptures.jpg",
  collectionDecor: "/images/collection-decor.jpg",
  galleryImperialGallery: "/images/gallery-imperial-gallery.jpg",
  galleryLostWaxStudio: "/images/gallery-lost-wax-studio.jpg",
  galleryGildedRelief: "/images/gallery-gilded-relief.jpg",
  gallerySahyadriCitadels: "/images/gallery-sahyadri-citadels.jpg",
  galleryMarathaArmoury: "/images/gallery-maratha-armoury.jpg",
  galleryKolhapurPatina: "/images/gallery-kolhapur-patina.jpg",
  frameWeaponryShadowbox: "/images/frame-weaponry-shadowbox.jpg",
  frameMaharajJharokha: "/images/frame-maharaj-jharokha.jpg",
  frameCoronationDurbar: "/images/frame-coronation-durbar.jpg",
  galleryCrimsonThroneStudy: "/images/gallery-crimson-throne-study.jpg",
  galleryArtisanElder: "/images/gallery-artisan-elder.jpg",
  bannerPortfolio: "/images/banner-portfolio.jpg",
  bannerCollections: "/images/banner-collections.jpg",
  bannerGallery: "/images/banner-gallery.jpg",
  bannerTestimonials: "/images/banner-testimonials.jpg",
  bannerContact: "/images/banner-contact.jpg",
  adminLogin: "/images/admin-login.jpg",
};

const PORTFOLIO_DATA = {
  products: [
    {
      id: "maratha-armoury-shadowbox-frame",
      name: "Maratha Armoury Teak Shadowbox Frame",
      category: "mural-frames",
      image: "/images/frame-weaponry-shadowbox.jpg",
      images: ["/images/frame-weaponry-shadowbox.jpg"],
      description:
        "A recessed hand-carved Indian teakwood shadowbox displaying ceremonial miniature replicas of the Bhavani Talwar, paired Katar daggers, and embossed brass Wagh Nakh over cotton-rag archival matting.",
      material: "Carved seasoned teakwood, cream cotton-rag matboard, and brass alloys",
      dimensions: "48 × 48 × 7.5 cm",
      weight: "3.4 kg",
      featured: true,
      popularity: 105,
      created: "2026-11-30",
      specifications:
        "Museum clear-glass ready bezel; concealed French cleat hanger; custom frame staining available.",
    },
    {
      id: "gilded-jharokha-maharaj-frame",
      name: "Gilded Jharokha Maharaj Bronze Relief Frame",
      category: "mural-frames",
      image: "/images/frame-maharaj-jharokha.jpg",
      images: ["/images/frame-maharaj-jharokha.jpg"],
      description:
        "An heirloom arched Jharokha teakwood gallery frame adorned with etched antique-brass corner filigree and deep burgundy suede backing around a high-relief portrait bust of Chhatrapati Shivaji Maharaj.",
      material: "Hand-carved teak jharokha frame, crimson suede, and cast bronze relief",
      dimensions: "52 × 38 × 8 cm",
      weight: "4.2 kg",
      featured: true,
      popularity: 104,
      created: "2026-11-29",
      specifications:
        "Scalloped arch woodwork crafted in Kolhapur; custom nameplate engraving included.",
    },
    {
      id: "rajyabhishek-sapphire-gold-frame",
      name: "Rajyabhishek Sovereign Gilded Relief Frame",
      category: "mural-frames",
      image: "/images/frame-coronation-durbar.jpg",
      images: ["/images/frame-coronation-durbar.jpg"],
      description:
        "An expansive royal coronation court wall relief framed in solid rosewood with brass corner brackets, featuring sapphire enamel border accents and luminous antique gold leaf highlights.",
      material: "Hand-sculpted mineral relief, gold leaf, enamel, and rosewood frame",
      dimensions: "78 × 116 × 6.5 cm",
      weight: "8.1 kg",
      featured: true,
      popularity: 103,
      created: "2026-11-28",
      specifications:
        "Architectural picture-light balanced matte glaze; reinforced heavy-duty wall brackets.",
    },
    {
      id: "shivaji-royal-bronze",
      name: "Chhatrapati Shivaji Maharaj Royal Bronze Statue",
      category: "statues",
      image: "/images/shivaji-bust.jpg",
      images: ["/images/shivaji-bust.jpg"],
      description:
        "A finely sculpted tribute to the founder of the Maratha Empire, finished in a rich antique bronze patina for a home, study, or institutional collection.",
      material: "Resin with antique bronze finish",
      dimensions: "28 × 16 × 12 cm",
      weight: "2.4 kg",
      featured: true,
      popularity: 98,
      created: "2026-09-11",
      specifications:
        "Hand-finished antique patina; felt-lined stone base; bespoke scale options available.",
    },
    {
      id: "pratapgad-equestrian-bronze",
      name: "Pratapgad Triumph Equestrian Bronze Statue",
      category: "statues",
      image: "/images/pratapgad-equestrian.jpg",
      images: ["/images/pratapgad-equestrian.jpg"],
      description:
        "Inspired by historic cavalry memorials, capturing Chhatrapati Shivaji Maharaj astride a rearing Marwari charger on a stepped black marble plinth.",
      material: "Cold-cast bronze resin and black marble base",
      dimensions: "38 × 26 × 18 cm",
      weight: "4.6 kg",
      featured: false,
      popularity: 94,
      created: "2026-11-12",
      specifications:
        "Chiaroscuro bronze patina; hand-gilded saddle borders; custom stone engraving available.",
    },
    {
      id: "raigad-royal-throne-replica",
      name: "Raigad Royal Simhasan Throne Replica",
      category: "replicas",
      image: "/images/raigad-throne-replica.jpg",
      images: ["/images/raigad-throne-replica.jpg"],
      description:
        "An heirloom architectural replica of the 32-man Raigad coronation pavilion featuring carved pillars, twin heraldic lions, and royal canopy work.",
      material: "Antique gold-plated alloy and seasoned rosewood base",
      dimensions: "30 × 24 × 24 cm",
      weight: "3.8 kg",
      featured: true,
      popularity: 93,
      created: "2026-11-08",
      specifications: "Velvet cushion insert; carved jharokha canopy; museum vitrine presentation.",
    },
    {
      id: "antique-maratha-sword",
      name: "Antique-Style Maratha Sword Replica",
      category: "weaponry",
      image: "/images/maratha-sword.jpg",
      images: ["/images/maratha-sword.jpg"],
      description:
        "A ceremonial display study inspired by traditional Maratha weaponry, featuring an ornate hilt and a finely detailed burgundy velvet decorative scabbard.",
      material: "Decorative alloy and wood; blunt display replica",
      dimensions: "76 × 12 × 7 cm",
      weight: "1.8 kg",
      featured: true,
      popularity: 88,
      created: "2026-07-18",
      specifications: "Non-functional ceremonial artwork; optional carved wall plaque mounting.",
    },
    {
      id: "ashtapradhan-court-mural",
      name: "Ashtapradhan Court Gilded Relief Frame",
      category: "mural-frames",
      image: "/images/ashtapradhan-mural.jpg",
      images: ["/images/ashtapradhan-mural.jpg"],
      description:
        "Panoramic teak-framed sculptural wall relief depicting the historic royal durbar court, finished in hand-burnished gold leaf and dark bronze shadows.",
      material: "Carved composite relief, antique gold leaf, and teak frame",
      dimensions: "75 × 120 × 6 cm",
      weight: "7.8 kg",
      featured: true,
      popularity: 92,
      created: "2026-11-10",
      specifications: "Concealed architectural cleat mount; signed by Kolhapur master artisans.",
    },
    {
      id: "coronation-heritage-sculpture",
      name: "Maharaj Coronation Heritage Sculpture",
      category: "statues",
      image: "/images/coronation-sculpture.jpg",
      images: ["/images/coronation-sculpture.jpg"],
      description:
        "A sovereign court composition inspired by the 1674 Raigad coronation, portraying Maharaj seated beneath an ornate chatri canopy on a dark basalt plinth.",
      material: "Hand-finished resin with bronze patina and gold accents",
      dimensions: "34 × 24 × 18 cm",
      weight: "4.1 kg",
      featured: false,
      popularity: 91,
      created: "2026-10-04",
      specifications: "Sculpted throne relief details; antique finish; display-ready basalt base.",
    },
    {
      id: "maratha-fort-miniature",
      name: "Handcrafted Maratha Fort Miniature",
      category: "replicas",
      image: "/images/fort-miniature.jpg",
      images: ["/images/fort-miniature.jpg"],
      description:
        "A detailed tabletop miniature inspired by the hill forts that shaped the Maratha story, with layered stonework bastions and saffron dhwaja standard.",
      material: "Hand-finished resin and stone-texture coating",
      dimensions: "32 × 21 × 15 cm",
      weight: "3.3 kg",
      featured: false,
      popularity: 82,
      created: "2026-10-17",
      specifications: "Individually textured masonry; fitted timber presentation plinth.",
    },
    {
      id: "sindhudurg-sea-fort-diorama",
      name: "Sindhudurg Sea-Fort Architectural Diorama",
      category: "replicas",
      image: "/images/sindhudurg-diorama.jpg",
      images: ["/images/sindhudurg-diorama.jpg"],
      description:
        "Curated scale diorama of the island citadel of Sindhudurg showing curved bastion walls, sea gate, inner courtyard shrines, and sculpted Konkan swells.",
      material: "Hand-tinted mineral composite on turned walnut base",
      dimensions: "35 × 35 × 14 cm",
      weight: "3.9 kg",
      featured: false,
      popularity: 79,
      created: "2026-11-05",
      specifications: "Brass inscription plaque option; sealed matte stonework coating.",
    },
    {
      id: "historic-wagh-nakh-replica",
      name: "Historic Maratha Wagh Nakh Collector Replica",
      category: "weaponry",
      image: "/images/wagh-nakh-replica.jpg",
      images: ["/images/wagh-nakh-replica.jpg"],
      description:
        "Museum-grade non-functional heritage study presented inside a lined deep burgundy velvet rosewood display casket with brass corner fittings.",
      material: "Aged patterned display alloy and solid rosewood case",
      dimensions: "22 × 15 × 6 cm",
      weight: "1.1 kg",
      featured: false,
      popularity: 85,
      created: "2026-11-02",
      specifications: "Presentation casket included; archival study piece for study display.",
    },
    {
      id: "dhal-dandpatta-wall-set",
      name: "Embossed Brass Dhal Shield & Gauntlet Set",
      category: "weaponry",
      image: "/images/dhal-dandpatta-set.jpg",
      images: ["/images/dhal-dandpatta-set.jpg"],
      description:
        "A commanding ceremonial armoury composition pairing a rosette-bossed hammered brass Dhal shield with an engraved gauntlet hilt mounted on oak.",
      material: "Hammered brass, aged bronze filigree, and bevelled oak board",
      dimensions: "54 × 48 × 9 cm",
      weight: "4.4 kg",
      featured: false,
      popularity: 86,
      created: "2026-10-28",
      specifications: "Pre-fitted architectural wall mount; natural wax-sealed brass finish.",
    },
    {
      id: "royal-heritage-mural",
      name: "Royal Heritage Wall Mural",
      category: "mural-frames",
      image: "/images/heritage-mural.jpg",
      images: ["/images/heritage-mural.jpg"],
      description:
        "A framed heritage artwork depicting ceremonial Maratha processions and hill citadels for an entryway, study, or boardroom gathering space.",
      material: "Sculpted low-relief artwork and corner-brass wood frame",
      dimensions: "60 × 90 × 5 cm",
      weight: "5.2 kg",
      featured: false,
      popularity: 74,
      created: "2026-06-03",
      specifications: "Custom architectural sizing available; protective matte glaze.",
    },
    {
      id: "maratha-warrior-sculpture",
      name: "Traditional Maratha Warrior Sculpture",
      category: "sculptures",
      image: "/images/warrior-sculpture.jpg",
      images: ["/images/warrior-sculpture.jpg"],
      description:
        "A powerful hand-finished figurine celebrating the fortitude and readiness of the Mavala sentinel tradition, poised atop a raw slate rock base.",
      material: "Resin with hand-applied dark bronze and brass accents",
      dimensions: "26 × 17 × 14 cm",
      weight: "2.1 kg",
      featured: false,
      popularity: 84,
      created: "2026-08-22",
      specifications: "Artisan-finished surface; raw slate pedestal; unique patina character.",
    },
    {
      id: "royal-emblem-plaque",
      name: "Maratha Royal Emblem Plaque",
      category: "mural-frames",
      image: "/images/royal-emblem-plaque.jpg",
      images: ["/images/royal-emblem-plaque.jpg"],
      description:
        "An octagonal sculptural wall medallion featuring raised radial sunburst geometry, lotus petal border, and dark teakwood molding for study or foyer.",
      material: "Antiqued bronze center medallion and carved hardwood surround",
      dimensions: "34 × 34 × 5 cm",
      weight: "1.6 kg",
      featured: false,
      popularity: 68,
      created: "2026-05-06",
      specifications: "Concealed keyhole mount; hand-rubbed bronze highlights.",
    },
    {
      id: "bespoke-heritage-installation",
      name: "Bespoke Heritage Architectural Commission",
      category: "custom-decor",
      image: "/images/bespoke-installation.jpg",
      images: ["/images/bespoke-installation.jpg"],
      description:
        "A tailored architectural commission for monumental foyers, heritage hospitality suites, and cultural institutions crafted from sandstone, bronze, and carved teak.",
      material: "Sandstone, cast bronze, and seasoned teakwood",
      dimensions: "Site-specific architectural scale",
      weight: "Custom fabricated",
      featured: false,
      popularity: 62,
      created: "2026-11-01",
      specifications:
        "Includes site scale study, patina sampling, and studio installation coordination.",
    },
  ],
  categories: [
    {
      id: "statues",
      name: "Chhatrapati Shivaji Maharaj Statues",
      shortName: "Maharaj Statues",
      description: "Sculptural tributes shaped with reverence for the Maratha legacy.",
      icon: "award",
      image: "/images/collection-statues.jpg",
      order: 1,
    },
    {
      id: "mural-frames",
      name: "Handcrafted Heritage Frames",
      shortName: "Handcrafted Frames",
      description:
        "Deep carved teak shadowboxes, velvet ceremonial mounts, and gilded relief wall frames crafted for distinguished spaces.",
      icon: "spark",
      image: "/images/collection-murals.jpg",
      order: 2,
    },
    {
      id: "replicas",
      name: "Maratha Historical Replicas",
      shortName: "Historical Replicas",
      description:
        "Detailed architectural keepsakes inspired by hill forts, citadels, and royal thrones.",
      icon: "layers",
      image: "/images/collection-replicas.jpg",
      order: 3,
    },
    {
      id: "weaponry",
      name: "Traditional Maratha Weaponry",
      shortName: "Maratha Weaponry",
      description: "Ceremonial display studies recalling historic swords, shields, and armouries.",
      icon: "shield",
      image: "/images/collection-weaponry.jpg",
      order: 4,
    },
    {
      id: "sculptures",
      name: "Handcrafted Sculptures",
      shortName: "Sculptures",
      description: "Small-batch warrior and court figurines finished by skilled Kolhapur hands.",
      icon: "user",
      image: "/images/collection-sculptures.jpg",
      order: 5,
    },
    {
      id: "custom-decor",
      name: "Customized Heritage Decor",
      shortName: "Custom Heritage Decor",
      description:
        "Bespoke monumental panels and heirloom commissions for residences and institutions.",
      icon: "edit",
      image: "/images/collection-decor.jpg",
      order: 6,
    },
  ],
  inquiries: [
    {
      id: "inq-1",
      name: "Rohan Sawant",
      phone: "98225 21408",
      email: "rohan@example.com",
      subject: "Custom foyer sculpture",
      message: "We would like to discuss a sculpture for our new reception space.",
      date: "2026-11-18",
      status: "New",
    },
    {
      id: "inq-2",
      name: "Nisha Jadhav",
      phone: "98224 63587",
      email: "nisha@example.com",
      subject: "Mural frame dimensions",
      message: "Please share available custom dimensions for the heritage mural.",
      date: "2026-11-12",
      status: "Contacted",
    },
  ],
  testimonials: [
    {
      id: "review-1",
      name: "Ananya Deshmukh",
      product: "Royal Bronze Statue",
      rating: 5,
      approved: true,
      text: "The detailing is beautiful and the finish feels wonderfully considered. It has become the centrepiece of our reading room.",
    },
    {
      id: "review-2",
      name: "Vikram Joshi",
      product: "Maratha Fort Miniature",
      rating: 5,
      approved: true,
      text: "A thoughtful piece with remarkable fort detail. The team helped us choose the right size for our office.",
    },
    {
      id: "review-3",
      name: "Meera Kulkarni",
      product: "Custom Heritage Decor",
      rating: 5,
      approved: true,
      text: "The custom mural brought the history of our family home to life. Excellent communication from start to finish.",
    },
  ],
  gallery: [
    {
      id: "gallery-crimson-throne",
      title: "Royal Velvet Ceremonial Showcase",
      tag: "Showroom Display",
      medium: "Hand-carved teak chair · Deep royal crimson velvet · Embossed brass Dhal & sword",
      image: "/images/gallery-crimson-throne-study.jpg",
    },
    {
      id: "gallery-master-artisan",
      title: "Kolhapur Master Patina Studio",
      tag: "Atelier Craftsmanship",
      medium: "Hand-chased bronze finishing · Fine mineral patina brushwork · Studio preservation",
      image: "/images/gallery-artisan-elder.jpg",
    },
    {
      id: "gallery-1",
      title: "The Maharaj Collection",
      tag: "Sculpture Monograph",
      medium: "Lost-wax cast bronze · Hand-rubbed Kolhapur patina · Black marble plinth",
      image: "/images/gallery-imperial-gallery.jpg",
    },
    {
      id: "gallery-2",
      title: "Made by Hand",
      tag: "Atelier Craftsmanship",
      medium: "Wax chasing · Chisel surface detailing · Oil & mineral patina glazing",
      image: "/images/gallery-lost-wax-studio.jpg",
    },
    {
      id: "gallery-3",
      title: "A Story in Every Frame",
      tag: "Gilded Relief Art",
      medium: "Hand-carved teak frame · Raised gesso relief · Antique gold leaf",
      image: "/images/gallery-gilded-relief.jpg",
    },
    {
      id: "gallery-4",
      title: "Guardians of the Sahyadri",
      tag: "Citadel Studies",
      medium: "Layered basalt stonework finish · Architectural bastion study · Scale dioramas",
      image: "/images/gallery-sahyadri-citadels.jpg",
    },
    {
      id: "gallery-5",
      title: "The Art of the Maratha Sword",
      tag: "Historic Armoury",
      medium: "Basket-hilt filigree · Velvet-wrapped scabbard · Ceremonial balance",
      image: "/images/gallery-maratha-armoury.jpg",
    },
    {
      id: "gallery-6",
      title: "Kolhapur Studio Patina",
      tag: "Surface Alchemy",
      medium: "Warm oxidation washes · Natural beeswax seal · Satin heirloom sheen",
      image: "/images/gallery-kolhapur-patina.jpg",
    },
  ],
  banner: {
    announcement: "Preserving India's Heritage Through Timeless Craftsmanship",
    eyebrow: "THE ART OF MARATHA HERITAGE",
    heading: "Crafting History. Preserving Heritage.",
    subtitle:
      "Explore timeless sculptures, historical replicas, and handcrafted heritage art sculpted in Kolhapur, Maharashtra.",
    image: "/images/rudra-hero.jpg",
    ctaText: "Explore Portfolio",
    ctaLink: "/portfolio",
    secondaryText: "Discover Our Craft",
    secondaryLink: "/about",
  },
  pageHeaders: {
    portfolio: "/images/banner-portfolio.jpg",
    collections: "/images/banner-collections.jpg",
    gallery: "/images/banner-gallery.jpg",
    testimonials: "/images/banner-testimonials.jpg",
    contact: "/images/banner-contact.jpg",
  },
  adminLogin: "/images/admin-login.jpg",
  homepage: {
    storyHeading: "Where History Meets Handcrafted Excellence",
    storyText:
      "Every creation at Rudra Arts And Handicrafts reflects a deep respect for India's heritage, the courage of the Maratha legacy, and the timeless beauty of traditional craftsmanship.",
    craftFeatures: [
      "Heritage-Inspired Designs",
      "Skilled Artisans",
      "Museum Patina Craft",
      "Bespoke Commissions",
    ],
    newsletterHeading: "Studio Journal & Exhibition Notes",
    newsletterText:
      "Stay informed about upcoming works, historical monographs, and private studio commissions from Kolhapur.",
    sectionVisibility: {
      frames: true,
      collections: true,
      signature: true,
      story: true,
      craftsmanship: true,
      gallery: true,
      custom: true,
      testimonials: true,
      newsletter: true,
    },
    sectionOrder: [
      "frames",
      "collections",
      "signature",
      "story",
      "craftsmanship",
      "gallery",
      "custom",
      "testimonials",
      "newsletter",
    ],
  },
  settings: {
    businessName: "Rudra Arts And Handicrafts",
    owner: "Satyajeet Arun Vaidya",
    phone: "8400456555",
    whatsapp: "918400456555",
    email: "rudra.arts30@gmail.com",
    address:
      "13th Ln, S.T. Colony, Sanmitra Housing Society, Rajarampuri, Kolhapur, Maharashtra 416008, India (Near Hrudam Hospital)",
    website: "",
    instagram: "https://www.instagram.com/rudra_arts.kolhapur/",
    facebook: "",
    footerDescription:
      "Handcrafted statues, historical replicas, and bespoke heritage sculptures created in Kolhapur, Maharashtra.",
    copyright: "© 2026 Rudra Arts And Handicrafts. Crafted with respect for our heritage.",
    businessHours: "Studio visits and commissions by appointment.",
  },
};

const LEGACY_IMAGE_URLS = {
  "/images/artisan-craft.png": "/images/artisan-craft.jpg",
  "/images/fort-miniature.png": "/images/fort-miniature.jpg",
  "/images/heritage-mural.png": "/images/heritage-mural.jpg",
  "/images/maratha-sword.png": "/images/maratha-sword.jpg",
  "/images/rudra-hero.png": "/images/rudra-hero.jpg",
  "/images/shivaji-bust.png": "/images/shivaji-bust.jpg",
};

export function resolveAssetUrls(value) {
  if (typeof value === "string") return LEGACY_IMAGE_URLS[value] || value;
  if (Array.isArray(value)) return value.map(resolveAssetUrls);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, resolveAssetUrls(entry)]),
    );
  }
  return value;
}

export const INITIAL_STORE = resolveAssetUrls(PORTFOLIO_DATA);

export function hydrateStore(savedStore = {}) {
  const { orders: _orders, customers: _customers, ...cleanSaved } = resolveAssetUrls(savedStore);
  const rawOrder = Array.isArray(cleanSaved.homepage?.sectionOrder)
    ? cleanSaved.homepage.sectionOrder.map((key) => (key === "bestsellers" ? "signature" : key))
    : INITIAL_STORE.homepage.sectionOrder;
  const normalizedOrder = rawOrder.includes("frames") ? rawOrder : ["frames", ...rawOrder];
  const rawVis = cleanSaved.homepage?.sectionVisibility || {};
  const mappedVis = {
    ...INITIAL_STORE.homepage.sectionVisibility,
    ...rawVis,
    signature:
      rawVis.signature ?? rawVis.bestsellers ?? INITIAL_STORE.homepage.sectionVisibility.signature,
  };
  return {
    ...INITIAL_STORE,
    ...cleanSaved,
    banner: { ...INITIAL_STORE.banner, ...(cleanSaved.banner || {}) },
    homepage: {
      ...INITIAL_STORE.homepage,
      ...(cleanSaved.homepage || {}),
      craftFeatures: Array.isArray(cleanSaved.homepage?.craftFeatures)
        ? cleanSaved.homepage.craftFeatures
        : INITIAL_STORE.homepage.craftFeatures,
      sectionVisibility: mappedVis,
      sectionOrder: Array.from(new Set(normalizedOrder)),
    },
    settings: {
      ...INITIAL_STORE.settings,
      ...(cleanSaved.settings || {}),
      instagram:
        !cleanSaved.settings?.instagram ||
        cleanSaved.settings.instagram === "https://www.instagram.com/"
          ? INITIAL_STORE.settings.instagram
          : cleanSaved.settings.instagram,
    },
  };
}

export const ADMIN_EMAIL = "admin@rudraarts.com";
export const ADMIN_PASSWORD = "Rudra@123";

export function matchesAdminCredentials(email, password) {
  return (
    typeof email === "string" &&
    email.trim().toLowerCase() === ADMIN_EMAIL &&
    password === ADMIN_PASSWORD
  );
}

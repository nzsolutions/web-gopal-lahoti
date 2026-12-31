export interface ExhibitionArtwork {
  id: string;
  chamberId: string;
  title: string;
  project: string;
  location: string;
  category: string;
  image: string;
  thumbnail?: string;
  description: string;
  materials: string[];
  dimensions: string;
  aspectRatio: "landscape" | "portrait" | "panoramic";
}

export const EXHIBITION_CATALOG: Record<string, ExhibitionArtwork[]> = {
  grand: [
    {
      id: "ch1_living",
      chamberId: "grand",
      title: "The Monolithic Living Suite",
      project: "Koregaon Park Estate",
      location: "Pune, Maharashtra",
      category: "Double-Height Main Salon",
      image: "/assets/exhibition/ch1_living.jpg",
      description:
        "A sprawling double-height living salon anchored by book-matched Italian Statuario marble slabs with subtle champagne gold veining. Bespoke low-profile modular seating in textured Belgian taupe linen wraps the central lounge, complemented by floating monolithic tables in honed Nero Marquina and brushed brass accents.",
      materials: ["Statuario Gold Marble", "Belgian Taupe Linen", "Honed Nero Marquina", "Brushed Brass Reveal"],
      dimensions: "12.2m × 5.8m Monumental Display",
      aspectRatio: "panoramic",
    },
    {
      id: "ch1_dining",
      chamberId: "grand",
      title: "The Grand Stone Salon",
      project: "Koregaon Park Estate",
      location: "Pune, Maharashtra",
      category: "Formal Living Salon",
      image: "/assets/exhibition/ch1_dining.jpg",
      description:
        "A grand formal living chamber featuring natural rustic stone wall cladding, coffered warm timber ceiling beams, tailored low-slung leather sofa seating, and round sculptural coffee tables bathed in generous natural daylight from garden glass fenestrations.",
      materials: ["Chiseled Natural Stone", "Smoked Walnut Beams", "Cognac Saddle Leather", "Architectural Downlights"],
      dimensions: "5.8m × 3.8m Wall Frame",
      aspectRatio: "landscape",
    },
    {
      id: "ch1_lounge",
      chamberId: "grand",
      title: "The Horizon Leather Lounge",
      project: "Koregaon Park Estate",
      location: "Pune, Maharashtra",
      category: "Modular Living Lounge",
      image: "/assets/exhibition/ch1_lounge.jpg",
      description:
        "An expansive modern living lounge with bespoke modular sectionals, floating stone coffee tables, geometric ceiling coffer trays, and an acoustic timber slat wall that balances grand scale with intimate conversation comfort.",
      materials: ["Modular Saddle Leather", "Geometric Coffer Trays", "Black Travertine Tables", "Acoustic Timber Slats"],
      dimensions: "5.8m × 3.8m Wall Frame",
      aspectRatio: "landscape",
    },
  ],

  versace: [
    {
      id: "ch2_woodbed",
      chamberId: "versace",
      title: "The Signature Versace Suite",
      project: "Worli Sea Face Residence",
      location: "Mumbai, Maharashtra",
      category: "Master Bedroom Chamber",
      image: "/assets/exhibition/ch2_woodbed.jpg",
      description:
        "The centerpiece master bedroom suite showcasing a bespoke burgundy aniline leather headboard, embroidered Versace silk accents, vertical fluted European white oak wall paneling, and dual minimalist brass pendant sconces providing intimate reading illumination.",
      materials: ["Burgundy Aniline Leather", "Versace Embroidered Silk", "Fluted White Oak Paneling", "Brushed Brass Sconces"],
      dimensions: "12.2m × 5.8m Monumental Display",
      aspectRatio: "panoramic",
    },
    {
      id: "ch2_bed1",
      chamberId: "versace",
      title: "The Versace Crest Atelier",
      project: "Worli Sea Face Residence",
      location: "Mumbai, Maharashtra",
      category: "Master Suite Detail",
      image: "/assets/exhibition/ch2_bed1.jpg",
      description:
        "Intimate composition highlighting the exquisite Versace embroidered crest pillow, plush cushioned headboard upholstery, polished burl veneer wall finish, and flush shadow gap joinery detailing.",
      materials: ["Versace Gold Crest Pillow", "High-Gloss Burl Veneer", "Custom Bedside Inductive Charging", "Matte Bronze Trim"],
      dimensions: "5.8m × 3.8m Wall Frame",
      aspectRatio: "landscape",
    },
    {
      id: "ch2_emerald",
      chamberId: "versace",
      title: "The Modern Noir Master Suite",
      project: "Worli Sea Face Residence",
      location: "Mumbai, Maharashtra",
      category: "Contemporary Master Suite",
      image: "/assets/exhibition/ch2_emerald.jpg",
      description:
        "Dramatic contemporary master suite with a deep charcoal velvet upholstered headboard, vertical natural wood wall slats, suspended spherical blown glass pendants, and subtle warm backlighting.",
      materials: ["Charcoal Belgian Velvet", "Vertical Wood Slats", "Artisan Blown Glass Pendants", "Smoked Oak Hardwood"],
      dimensions: "5.8m × 3.8m Wall Frame",
      aspectRatio: "landscape",
    },
  ],

  sacred: [
    {
      id: "ch3_mandir_classic",
      chamberId: "sacred",
      title: "The Divine Venkateswara Sanctum",
      project: "Amanora Park Town Sanctuary",
      location: "Pune, Maharashtra",
      category: "Sacred Mandir Chamber",
      image: "/assets/exhibition/ch3_mandir_classic.jpg",
      description:
        "A monumental puja altar centered on an illuminated circular halo of Lord Tirupati Venkateswara, framed by a laser-etched Sanskrit Gayatri Mantra feature wall, Om iconographic engravings, and bespoke fluted coral red deity storage cabinetry.",
      materials: ["Backlit Venkateswara Halo", "Laser-Etched Gayatri Wall", "Fluted Coral Deity Credenza", "Solid Cast Brass Bells"],
      dimensions: "12.2m × 5.8m Monumental Display",
      aspectRatio: "panoramic",
    },
    {
      id: "ch3_stone_altar",
      chamberId: "sacred",
      title: "The Sacred Altar & Temple Bells",
      project: "Amanora Park Town Sanctuary",
      location: "Pune, Maharashtra",
      category: "Spiritual Puja Mandir",
      image: "/assets/exhibition/ch3_stone_altar.jpg",
      description:
        "Sprawling frontal view of the sacred altar displaying handcrafted solid brass temple bells suspended from link chains, polished brass diya holders, and authentic brass deity idols resting upon the carved ceremonial altar table.",
      materials: ["Solid Brass Temple Bells", "Carved Coral Wood Altar", "Cast Brass Idols", "Architectural Accent Downlights"],
      dimensions: "5.8m × 3.8m Wall Frame",
      aspectRatio: "landscape",
    },
    {
      id: "ch3_foyer",
      chamberId: "sacred",
      title: "The Heritage Teakwood Mandir",
      project: "Amanora Park Town Sanctuary",
      location: "Pune, Maharashtra",
      category: "Traditional Temple Mandir",
      image: "/assets/exhibition/ch3_foyer.jpg",
      description:
        "A serene spiritual lounge framed by warm stone textures, soft indirect cove illumination, and sacred Om wall detailing crafted for peaceful contemplation.",
      materials: ["Burmese Teakwood", "Floral Jali Door Panels", "Radiant Mandala Ceiling", "White Statuario Base"],
      dimensions: "5.8m × 3.8m Wall Frame",
      aspectRatio: "landscape",
    },
  ],

  corporate: [
    {
      id: "ch4_boardroom",
      chamberId: "corporate",
      title: "The Presidential Boardroom",
      project: "BKC Commercial Hub",
      location: "Mumbai, Maharashtra",
      category: "Executive Boardroom",
      image: "/assets/exhibition/ch4_boardroom.jpg",
      description:
        "A monumental executive boardroom centered around a custom conference table with ergonomic high-back executive leather armchairs, rich book-matched walnut wall paneling, and an integrated ceiling lighting grid with flush linear diffusers.",
      materials: ["Book-matched Walnut Paneling", "Ergonomic Executive Leather", "Linear Track Lighting Grid", "Acoustic Glass Partitions"],
      dimensions: "12.2m × 5.8m Monumental Display",
      aspectRatio: "panoramic",
    },
    {
      id: "ch4_skylounge",
      chamberId: "corporate",
      title: "The Managing Director Cabin",
      project: "BKC Commercial Hub",
      location: "Mumbai, Maharashtra",
      category: "Managing Director Suite",
      image: "/assets/exhibition/ch4_skylounge.jpg",
      description:
        "The private executive suite of the Managing Director, featuring a monolithic modern executive desk, cognac leather executive chair, contemporary cobalt blue wall artwork, and visitor seating lounge.",
      materials: ["Monolithic Executive Desk", "Cognac Saddle Leather", "Curated Blue Fine Art Panels", "Concealed Cable Management"],
      dimensions: "5.8m × 3.8m Wall Frame",
      aspectRatio: "landscape",
    },
    {
      id: "ch4_vip",
      chamberId: "corporate",
      title: "The Executive Gallery Lounge",
      project: "BKC Commercial Hub",
      location: "Mumbai, Maharashtra",
      category: "Executive Gallery & Foyer",
      image: "/assets/exhibition/ch4_vip.jpg",
      description:
        "A refined commercial gallery corridor featuring paneled matte charcoal millwork, curated abstract artworks, and warm architectural accent lighting.",
      materials: ["Paneled Charcoal Millwork", "Curated Abstract Fine Art", "Linear Track Spotlights", "Polished Italian Marble Floor"],
      dimensions: "5.8m × 3.8m Wall Frame",
      aspectRatio: "landscape",
    },
  ],

  royal_living: [
    {
      id: "ch5_living",
      chamberId: "royal_living",
      title: "The Royal Media & Living Salon",
      project: "Koregaon Park Estate",
      location: "Pune, Maharashtra",
      category: "Double-Height Living Salon",
      image: "/assets/exhibition/ch5_living.jpg",
      description:
        "An expansive living salon centered on a bespoke backlit marble media wall with warm vertical timber millwork, tailored cream leather sectionals, floating tiered coffee tables, and layered cove illumination.",
      materials: ["Backlit Italian Marble", "Vertical Timber Millwork", "Cream Italian Leather", "Layered Cove Illumination"],
      dimensions: "12.2m × 5.8m Monumental Display",
      aspectRatio: "panoramic",
    },
    {
      id: "ch5_lounge",
      chamberId: "royal_living",
      title: "The Bespoke Leather Conversation Lounge",
      project: "Koregaon Park Estate",
      location: "Pune, Maharashtra",
      category: "Executive Living Lounge",
      image: "/assets/exhibition/ch5_lounge.jpg",
      description:
        "An intimate living lounge designed for deep conversation, featuring plush low-profile leather armchairs, a chiseled stone coffee table, and ceiling-recessed linen drapery filtering soft diffuse daylight.",
      materials: ["Supple Italian Leather", "Chiseled Stone Coffee Table", "Recessed Linen Drapery", "Minimalist Wall Sconces"],
      dimensions: "5.8m × 3.8m Wall Frame",
      aspectRatio: "landscape",
    },
    {
      id: "ch5_minimalist",
      chamberId: "royal_living",
      title: "The Contemporary Minimalist Living Pavilion",
      project: "Koregaon Park Estate",
      location: "Pune, Maharashtra",
      category: "Minimalist Living Room",
      image: "/assets/exhibition/ch5_minimalist.jpg",
      description:
        "Architectural study of a cantilevered floating staircase with concealed riser illumination and double-height sheer drapery.",
      materials: ["Cantilevered Floating Steps", "Architectural Glass Cocktail Table", "White Statuario Marble", "Fluted Wall Finishes"],
      dimensions: "5.8m × 3.8m Wall Frame",
      aspectRatio: "landscape",
    },
  ],

  corporate_lobby: [
    {
      id: "ch6_reception",
      chamberId: "corporate_lobby",
      title: "The Laxmi Commercial Reception Desk",
      project: "BKC Commercial Hub",
      location: "Mumbai, Maharashtra",
      category: "Corporate Reception & Concierge",
      image: "/assets/exhibition/ch6_reception.jpg",
      description:
        "A commanding commercial reception area highlighted by a sculptural brushed brass concierge desk, illuminated backlit corporate insignia, chevron wood wall accents, and custom fluted glass conference portals.",
      materials: ["Brushed Brass Concierge Counter", "Illuminated Chevron Wood Wall", "Fluted Glass Partitions", "Polished Marble Floor"],
      dimensions: "12.2m × 5.8m Monumental Display",
      aspectRatio: "panoramic",
    },
    {
      id: "ch6_chevron",
      chamberId: "corporate_lobby",
      title: "The Sculptural Chevron Reception Counter",
      project: "BKC Commercial Hub",
      location: "Mumbai, Maharashtra",
      category: "Reception Counter Detail",
      image: "/assets/exhibition/ch6_chevron.jpg",
      description:
        "Frontal architectural focus on the handcrafted chevron timber paneling, laser-cut metallic company insignia, and minimalist linear overhead illumination.",
      materials: ["Handcrafted Chevron Timber", "Laser-Cut Brass Insignia", "Linear Overhead Pendant", "Recessed Baseboard Glow"],
      dimensions: "5.8m × 3.8m Wall Frame",
      aspectRatio: "landscape",
    },
    {
      id: "ch6_lobby",
      chamberId: "corporate_lobby",
      title: "The Monumental Commercial Entrance Lobby",
      project: "BKC Commercial Hub",
      location: "Mumbai, Maharashtra",
      category: "Commercial Headquarters Foyer",
      image: "/assets/exhibition/ch6_lobby.jpg",
      description:
        "Frameless glass entrance portal featuring laser-etched metallic branding, architectural brass pulls, and warm marble lobby transitions.",
      materials: ["Continuous Italian Marble", "Frameless Glass Partitions", "Aubergine Fluted Accent Walls", "Recessed Linear Lighting"],
      dimensions: "5.8m × 3.8m Wall Frame",
      aspectRatio: "landscape",
    },
  ],
};

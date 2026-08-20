/**
 * StyleHub Product & E-Commerce Data Store
 * Handles products database, cart, wishlist, orders, and localStorage persistence.
 */

const PRODUCTS = [
  {
    id: "prod-1",
    title: "Midnight Silk Evening Gown",
    brand: "Maison Élégance",
    category: "women",
    subCategory: "Dresses",
    price: 1250,
    originalPrice: 1500,
    discount: "15% Off",
    rating: 4.8,
    reviewsCount: 42,
    isLimited: true,
    tag: "Editorial Pick",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd3-hBe8Oi03uzxdCPjfcc2e251z-2JKP83X-TIHZz2VgmvaUfQcVh0KeE06T6FotjDp-jwceuRBulE_vUnyYkaPGKnid6ynZqugG4QAhX3srkqNNgdMjL0Td6AzIiLn-JqRuxxGiJzET4C6Kina3JIRVuo7EKX9LlEAF0KgfdFkm466TshlmpieUUvxxfVYYUTgGG-lMQ2rPjzr2jc1lhhSJNxUui0JQv-heGldobwJr4kw7-l50J",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBd3-hBe8Oi03uzxdCPjfcc2e251z-2JKP83X-TIHZz2VgmvaUfQcVh0KeE06T6FotjDp-jwceuRBulE_vUnyYkaPGKnid6ynZqugG4QAhX3srkqNNgdMjL0Td6AzIiLn-JqRuxxGiJzET4C6Kina3JIRVuo7EKX9LlEAF0KgfdFkm466TshlmpieUUvxxfVYYUTgGG-lMQ2rPjzr2jc1lhhSJNxUui0JQv-heGldobwJr4kw7-l50J",
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Midnight Blue", hex: "#1A1A2E", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd3-hBe8Oi03uzxdCPjfcc2e251z-2JKP83X-TIHZz2VgmvaUfQcVh0KeE06T6FotjDp-jwceuRBulE_vUnyYkaPGKnid6ynZqugG4QAhX3srkqNNgdMjL0Td6AzIiLn-JqRuxxGiJzET4C6Kina3JIRVuo7EKX9LlEAF0KgfdFkm466TshlmpieUUvxxfVYYUTgGG-lMQ2rPjzr2jc1lhhSJNxUui0JQv-heGldobwJr4kw7-l50J" },
      { name: "Dusty Rose", hex: "#8f6f73", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&auto=format&fit=crop&q=80" },
      { name: "Pearl White", hex: "#f9f9f9", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["XS", "S", "M", "L"],
    description: "Crafted from 100% pure Mulberry silk, this floor-length gown embodies fluid minimalism. Designed with a draped neck and subtle low back, offering effortless elegance for gala evenings.",
    details: ["100% Pure Mulberry Silk", "Concealed back zip closure", "Dry clean only", "Made in Milan"]
  },
  {
    id: "prod-2",
    title: "Pleated Satin Slip Dress",
    brand: "Atelier Studio",
    category: "women",
    subCategory: "Dresses",
    price: 580,
    originalPrice: 650,
    discount: "11% Off",
    rating: 4.9,
    reviewsCount: 28,
    isLimited: false,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Emerald Green", hex: "#0B3C26", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80" },
      { name: "Obsidian", hex: "#1A1A1A", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["XS", "S", "M", "L"],
    description: "Minimalist satin slip dress with fine spaghetti straps and hand-pleated liquid drape.",
    details: ["100% Heavy Satin Silk", "Adjustable delicate straps", "Dry clean only"]
  },
  {
    id: "prod-3",
    title: "Emerald Velvet Gala Gown",
    brand: "Maison Élégance",
    category: "women",
    subCategory: "Dresses",
    price: 920,
    originalPrice: 1100,
    discount: "16% Off",
    rating: 4.9,
    reviewsCount: 56,
    isLimited: true,
    tag: "New",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Deep Emerald", hex: "#042F1A", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&auto=format&fit=crop&q=80" },
      { name: "Ruby Red", hex: "#4A0404", image: "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["XS", "S", "M", "L"],
    description: "Sculptural velvet gown featuring an off-the-shoulder neckline and dramatic thigh-high slit.",
    details: ["Silk Velvet Blend", "Internal boning structure", "Made in Paris"]
  },
  {
    id: "prod-4",
    title: "Sculptural Satin Column Dress",
    brand: "Haute Edition",
    category: "women",
    subCategory: "Dresses",
    price: 820,
    originalPrice: 950,
    discount: "14% Off",
    rating: 4.9,
    reviewsCount: 19,
    isLimited: true,
    tag: "Runway",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Sand Beige", hex: "#D8C5B0", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80" },
      { name: "Cream White", hex: "#F3F3F3", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["XS", "S", "M", "L"],
    description: "Floor-length column dress with architectural shoulder fold detailing and seamless silk lining.",
    details: ["100% Organic Silk Satin", "Concealed back zip", "Made in Milan"]
  },
  {
    id: "prod-5",
    title: "Silk Chiffon Floral Cocktail Dress",
    brand: "Maison Élégance",
    category: "women",
    subCategory: "Dresses",
    price: 480,
    originalPrice: 550,
    discount: "12% Off",
    rating: 4.7,
    reviewsCount: 33,
    isLimited: false,
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Blush Floral", hex: "#E4BDC2", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop&q=80" },
      { name: "Ivory", hex: "#FFFFFF", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["XS", "S", "M", "L"],
    description: "Airy silk chiffon cocktail dress with subtle floral print, tiered hemline, and mother-of-pearl buttons.",
    details: ["100% Silk Chiffon", "Tiered hem", "Dry clean only"]
  },
  {
    id: "prod-6",
    title: "Asymmetric Crepe Midi Dress",
    brand: "Atelier Studio",
    category: "women",
    subCategory: "Dresses",
    price: 620,
    originalPrice: 700,
    discount: "11% Off",
    rating: 4.8,
    reviewsCount: 22,
    isLimited: false,
    tag: "Essential",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Charcoal Grey", hex: "#45455B", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80" },
      { name: "Midnight Black", hex: "#1A1C1C", image: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["S", "M", "L"],
    description: "Tailored crepe midi dress with asymmetric neckline fold and fitted silhouette.",
    details: ["Wool Crepe Blend", "Hidden side zip", "Dry clean only"]
  },
  {
    id: "prod-15",
    title: "Ethereal Crystal Tulle Evening Gown",
    brand: "Maison Élégance",
    category: "women",
    subCategory: "Dresses",
    price: 1350,
    originalPrice: 1600,
    discount: "15% Off",
    rating: 5.0,
    reviewsCount: 19,
    isLimited: true,
    tag: "New",
    image: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Midnight Black", hex: "#0B0C10", image: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=800&auto=format&fit=crop&q=80" },
      { name: "Champagne Silver", hex: "#E5E5E5", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["XS", "S", "M", "L"],
    description: "Floor-length crystal-embellished tulle gown with a sweetheart corset bodice and cascading sparkle detailing.",
    details: ["French Tulle & Silk Mesh", "Internal Corset Boning", "Hand-appliquéd crystals", "Dry clean only"]
  },
  {
    id: "prod-16",
    title: "Sculptural Rose Satin Midi Dress",
    brand: "Atelier Studio",
    category: "women",
    subCategory: "Dresses",
    price: 890,
    originalPrice: 1050,
    discount: "15% Off",
    rating: 4.9,
    reviewsCount: 27,
    isLimited: true,
    tag: "New",
    image: "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Scarlet Red", hex: "#900C3F", image: "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=800&auto=format&fit=crop&q=80" },
      { name: "Pearl Ivory", hex: "#FFFDF0", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["XS", "S", "M", "L"],
    description: "Sculptural duchess satin midi dress with 3D rose drape bodice and signature high-front leg slit.",
    details: ["100% Duchess Satin Silk", "Concealed back zip", "Dry clean only", "Made in Paris"]
  },
  {
    id: "prod-17",
    title: "Obsidian Luminary Aurora Silk Gown",
    brand: "StyleHub Vault Exclusive",
    category: "new_exclusive",
    subCategory: "Dresses",
    price: 1480,
    originalPrice: 1750,
    discount: "15% Off",
    rating: 5.0,
    reviewsCount: 31,
    isLimited: true,
    tag: "New",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBd3-hBe8Oi03uzxdCPjfcc2e251z-2JKP83X-TIHZz2VgmvaUfQcVh0KeE06T6FotjDp-jwceuRBulE_vUnyYkaPGKnid6ynZqugG4QAhX3srkqNNgdMjL0Td6AzIiLn-JqRuxxGiJzET4C6Kina3JIRVuo7EKX9LlEAF0KgfdFkm466TshlmpieUUvxxfVYYUTgGG-lMQ2rPjzr2jc1lhhSJNxUui0JQv-heGldobwJr4kw7-l50J"
    ],
    colors: [
      { name: "Aurora Gold & Obsidian", hex: "#D4AF37", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80" },
      { name: "Midnight Sapphire", hex: "#0F2027", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd3-hBe8Oi03uzxdCPjfcc2e251z-2JKP83X-TIHZz2VgmvaUfQcVh0KeE06T6FotjDp-jwceuRBulE_vUnyYkaPGKnid6ynZqugG4QAhX3srkqNNgdMjL0Td6AzIiLn-JqRuxxGiJzET4C6Kina3JIRVuo7EKX9LlEAF0KgfdFkm466TshlmpieUUvxxfVYYUTgGG-lMQ2rPjzr2jc1lhhSJNxUui0JQv-heGldobwJr4kw7-l50J" }
    ],
    sizes: ["XS", "S", "M", "L"],
    description: "An ultra-exclusive New Arrivals vault piece. Crafted from fluid liquid gold aurora silk with asymmetrical pleated shoulder fold and trailing train. Only available in New Arrivals.",
    details: ["100% Hand-Dyed Aurora Silk", "Exclusive Vault Drop - New Arrivals Only", "Internal corset architecture", "Dry clean only"]
  },

  // MEN'S COLLECTION
  {
    id: "prod-7",
    title: "Tailored Italian Tuxedo Suit",
    brand: "Haute Edition",
    category: "men",
    subCategory: "Suits & Tailoring",
    price: 1450,
    originalPrice: 1650,
    discount: "12% Off",
    rating: 4.9,
    reviewsCount: 38,
    isLimited: true,
    tag: "Runway",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Midnight Black", hex: "#0A0A0C", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80" },
      { name: "Deep Navy", hex: "#121A2B", image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["38R", "40R", "42R", "44R"],
    description: "Architectural double-breasted Italian tuxedo crafted from Super 150s virgin wool with silk satin peak lapels.",
    details: ["100% Super 150s Virgin Wool", "Silk Satin Lapels", "Dry clean only", "Made in Milan"]
  },
  {
    id: "prod-8",
    title: "Classic Double-Breasted Suit",
    brand: "Atelier Studio",
    category: "men",
    subCategory: "Suits & Tailoring",
    price: 980,
    originalPrice: 1100,
    discount: "10% Off",
    rating: 4.8,
    reviewsCount: 26,
    isLimited: false,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Navy Blue", hex: "#1B2838", image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=800&auto=format&fit=crop&q=80" },
      { name: "Charcoal", hex: "#3A3D40", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["38R", "40R", "42R", "44R"],
    description: "Refined navy wool suit with double-breasted horn button closure and structured shoulders.",
    details: ["Wool & Cashmere Blend", "Bemberg Viscose Lining", "Dry clean only"]
  },
  {
    id: "prod-9",
    title: "Velvet Evening Dinner Jacket",
    brand: "Maison Élégance",
    category: "men",
    subCategory: "Suits & Tailoring",
    price: 890,
    originalPrice: 990,
    discount: "10% Off",
    rating: 4.9,
    reviewsCount: 19,
    isLimited: true,
    tag: "Editorial Pick",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Burgundy Velvet", hex: "#4A0E17", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80" },
      { name: "Black Velvet", hex: "#0D0D0D", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["38R", "40R", "42R"],
    description: "Rich cotton-velvet dinner jacket featuring black silk shawl collar and tailored silhouette.",
    details: ["100% Cotton Velvet", "Silk Shawl Collar", "Made in Florence"]
  },
  {
    id: "prod-10",
    title: "Minimalist Linen Summer Suit",
    brand: "Atelier Studio",
    category: "men",
    subCategory: "Suits & Tailoring",
    price: 750,
    originalPrice: 850,
    discount: "11% Off",
    rating: 4.7,
    reviewsCount: 31,
    isLimited: false,
    tag: "New",
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Oatmeal Beige", hex: "#D6C7B2", image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&auto=format&fit=crop&q=80" },
      { name: "Pure White", hex: "#F7F7F7", image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["38R", "40R", "42R"],
    description: "Lightweight organic linen two-piece suit designed for warm evening receptions.",
    details: ["100% Organic Linen", "Unstructured shoulders", "Dry clean only"]
  },

  // KIDS' COLLECTION
  {
    id: "prod-11",
    title: "Junior Velvet Festive Dress",
    brand: "StyleHub Petite",
    category: "kids",
    subCategory: "Dresses",
    price: 280,
    originalPrice: 320,
    discount: "12% Off",
    rating: 4.9,
    reviewsCount: 24,
    isLimited: true,
    tag: "Petite Pick",
    image: "images/kids-dress-1.png",
    gallery: [
      "images/kids-dress-1.png",
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Ruby Velvet", hex: "#6B0D1A", image: "images/kids-dress-1.png" },
      { name: "Midnight Navy", hex: "#131B2A", image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["4Y", "6Y", "8Y", "10Y"],
    description: "Soft velvet party dress crafted with a delicate lace collar and satin bow waist belt.",
    details: ["Cotton Velvet & Silk Sash", "Back zipper", "Dry clean only"]
  },
  {
    id: "prod-12",
    title: "Little Atelier Tuxedo Suit",
    brand: "StyleHub Petite",
    category: "kids",
    subCategory: "Suits & Tailoring",
    price: 340,
    originalPrice: 380,
    discount: "10% Off",
    rating: 4.9,
    reviewsCount: 18,
    isLimited: true,
    tag: "New",
    image: "images/kids-tuxedo-2.png",
    gallery: [
      "images/kids-tuxedo-2.png",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Classic Black", hex: "#0F0F10", image: "images/kids-tuxedo-2.png" },
      { name: "Midnight Navy", hex: "#1B2838", image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=800&auto=format&fit=crop&q=80" },
      { name: "Ivory White", hex: "#F5F5F5", image: "images/kids-tuxedo-2.png" }
    ],
    sizes: ["4Y", "6Y", "8Y", "10Y"],
    description: "Miniature formal tuxedo suit complete with satin-trimmed jacket, tailored trousers, and silk bowtie.",
    details: ["Wool Blend Jacket", "Adjustable inner waistband", "Dry clean only"]
  },
  {
    id: "prod-13",
    title: "Royal Yellow Tiered Ballgown",
    brand: "Brydealo Couture Junior",
    category: "kids",
    subCategory: "Dresses",
    price: 420,
    originalPrice: 480,
    discount: "12% Off",
    rating: 5.0,
    reviewsCount: 36,
    isLimited: true,
    tag: "Haute Pick",
    image: "images/yellow-ballgown-kids.png",
    gallery: [
      "images/yellow-ballgown-kids.png",
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Sunshine Yellow", hex: "#E8D84A", image: "images/yellow-ballgown-kids.png" },
      { name: "Champagne Gold", hex: "#E3D3B5", image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"],
    description: "High-luxury yellow tiered organza ballgown featuring a crystal-embellished sleeveless bodice and cascading ruffle skirt for formal galas and celebrations.",
    details: ["Sequined & Crystal Bodice", "Multi-Tiered Organza Skirt", "Concealed back zip", "Dry clean only"]
  },
  {
    id: "prod-14",
    title: "Tailored Wool Cashmere Overcoat",
    brand: "Haute Edition Junior",
    category: "kids",
    subCategory: "Outerwear",
    price: 290,
    originalPrice: 340,
    discount: "14% Off",
    rating: 4.9,
    reviewsCount: 14,
    isLimited: true,
    tag: "Essential",
    image: "images/kids-overcoat.png",
    gallery: [
      "images/kids-overcoat.png",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=800&auto=format&fit=crop&q=80"
    ],
    colors: [
      { name: "Camel Tan", hex: "#C19A6B", image: "images/kids-overcoat.png" },
      { name: "Navy Blue", hex: "#1C2836", image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=800&auto=format&fit=crop&q=80" }
    ],
    sizes: ["4Y", "6Y", "8Y", "10Y"],
    description: "Double-breasted wool cashmere overcoat tailored for young fashion lovers.",
    details: ["Wool & Cashmere Blend", "Horn button closures", "Dry clean only"]
  }
];

// LocalStorage Keys
const KEYS = {
  CART: "stylehub_cart_v2",
  WISHLIST: "stylehub_wishlist_v2",
  USER: "stylehub_user_v1",
  ORDERS: "stylehub_orders_v1",
  ADDRESSES: "stylehub_addresses_v1"
};

const DEFAULT_ADDRESSES = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "Sophia Sterling",
    street: "742 Evergreen Terrace",
    apt: "Apt 4B",
    city: "New York",
    state: "NY",
    zip: "10001",
    country: "United States",
    phone: "+1 (555) 234-5678",
    isDefault: true
  },
  {
    id: "addr-2",
    label: "Office / Work",
    fullName: "Sophia Sterling",
    street: "450 Lexington Avenue",
    apt: "Suite 1200",
    city: "Manhattan",
    state: "NY",
    zip: "10017",
    country: "United States",
    phone: "+1 (555) 987-6543",
    isDefault: false
  }
];

// State Store Manager
class Store {
  constructor() {
    this.cart = this.load(KEYS.CART, []);
    this.wishlist = this.load(KEYS.WISHLIST, []);
    this.user = this.load(KEYS.USER, {
      name: "Sophia Sterling",
      email: "sophia.sterling@fashion.com",
      phone: "+1 (555) 234-5678",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      address: "742 Evergreen Terrace, New York, NY 10001",
      city: "New York",
      country: "United States"
    });
    this.orders = this.load(KEYS.ORDERS, []);
    this.addresses = this.load(KEYS.ADDRESSES, DEFAULT_ADDRESSES);

    // Realtime Cross-Tab / Cross-Window State Sync Listener
    window.addEventListener("storage", (e) => {
      if (e.key === KEYS.CART) {
        this.cart = this.load(KEYS.CART, []);
        window.dispatchEvent(new CustomEvent("cart-updated", { detail: { count: this.getCartCount() } }));
      } else if (e.key === KEYS.WISHLIST) {
        this.wishlist = this.load(KEYS.WISHLIST, []);
        window.dispatchEvent(new CustomEvent("wishlist-updated", { detail: { count: this.wishlist.length } }));
      } else if (e.key === KEYS.ADDRESSES) {
        this.addresses = this.load(KEYS.ADDRESSES, DEFAULT_ADDRESSES);
        window.dispatchEvent(new CustomEvent("addresses-updated", { detail: { addresses: this.addresses } }));
      }
    });
  }

  load(key, fallback) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  save(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.error("Storage error:", e);
    }
  }

  // Product getters
  getProducts() {
    return PRODUCTS;
  }

  getProductById(id) {
    return PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  }

  // Cart operations
  getCart() {
    return this.cart.map(item => {
      const product = this.getProductById(item.id);
      return {
        ...item,
        product
      };
    });
  }

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  getCartSubtotal() {
    return this.cart.reduce((sum, item) => {
      const p = this.getProductById(item.id);
      return sum + (p ? p.price * item.quantity : 0);
    }, 0);
  }

  addToCart(productId, quantity = 1, color = null, size = null) {
    const product = this.getProductById(productId);
    const selColor = color || (product.colors[0] ? product.colors[0].name : "");
    const selSize = size || (product.sizes[0] || "M");

    const existingIndex = this.cart.findIndex(
      item => item.id === productId && item.selectedColor === selColor && item.selectedSize === selSize
    );

    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += quantity;
    } else {
      this.cart.push({
        id: productId,
        quantity,
        selectedColor: selColor,
        selectedSize: selSize
      });
    }

    this.save(KEYS.CART, this.cart);
    window.dispatchEvent(new CustomEvent("cart-updated", { detail: { count: this.getCartCount() } }));
  }

  updateCartQuantity(index, quantity) {
    if (quantity <= 0) {
      this.cart.splice(index, 1);
    } else {
      this.cart[index].quantity = quantity;
    }
    this.save(KEYS.CART, this.cart);
    window.dispatchEvent(new CustomEvent("cart-updated", { detail: { count: this.getCartCount() } }));
  }

  removeFromCart(index) {
    this.cart.splice(index, 1);
    this.save(KEYS.CART, this.cart);
    window.dispatchEvent(new CustomEvent("cart-updated", { detail: { count: this.getCartCount() } }));
  }

  clearCart() {
    this.cart = [];
    this.save(KEYS.CART, this.cart);
    window.dispatchEvent(new CustomEvent("cart-updated", { detail: { count: 0 } }));
  }

  // Wishlist operations
  getWishlist() {
    return this.wishlist.map(id => this.getProductById(id)).filter(Boolean);
  }

  isInWishlist(productId) {
    return this.wishlist.includes(productId);
  }

  toggleWishlist(productId) {
    const index = this.wishlist.indexOf(productId);
    let added = false;
    if (index > -1) {
      this.wishlist.splice(index, 1);
    } else {
      this.wishlist.push(productId);
      added = true;
    }
    this.save(KEYS.WISHLIST, this.wishlist);
    window.dispatchEvent(new CustomEvent("wishlist-updated", { detail: { count: this.wishlist.length } }));
    return added;
  }

  // User & Orders
  getUser() {
    return this.user;
  }

  updateUser(userData) {
    this.user = { ...this.user, ...userData };
    this.save(KEYS.USER, this.user);
  }

  // Address operations
  getAddresses() {
    return this.addresses;
  }

  getAddressById(id) {
    return this.addresses.find(a => a.id === id);
  }

  addAddress(addressData) {
    const newAddress = {
      id: `addr-${Date.now()}`,
      label: addressData.label || "Home",
      fullName: addressData.fullName || this.user.name,
      street: addressData.street || "",
      apt: addressData.apt || "",
      city: addressData.city || "",
      state: addressData.state || "",
      zip: addressData.zip || "",
      country: addressData.country || "United States",
      phone: addressData.phone || this.user.phone,
      isDefault: Boolean(addressData.isDefault) || this.addresses.length === 0
    };

    if (newAddress.isDefault) {
      this.addresses.forEach(a => a.isDefault = false);
    }

    this.addresses.push(newAddress);
    this.saveAddresses();
    return newAddress;
  }

  updateAddress(id, addressData) {
    const index = this.addresses.findIndex(a => a.id === id);
    if (index === -1) return null;

    if (addressData.isDefault) {
      this.addresses.forEach(a => a.isDefault = false);
    }

    this.addresses[index] = {
      ...this.addresses[index],
      ...addressData,
      id
    };

    this.saveAddresses();
    return this.addresses[index];
  }

  setDefaultAddress(id) {
    this.addresses.forEach(a => {
      a.isDefault = (a.id === id);
    });
    this.saveAddresses();
  }

  deleteAddress(id) {
    const index = this.addresses.findIndex(a => a.id === id);
    if (index === -1) return;

    const wasDefault = this.addresses[index].isDefault;
    this.addresses.splice(index, 1);

    if (wasDefault && this.addresses.length > 0) {
      this.addresses[0].isDefault = true;
    }

    this.saveAddresses();
  }

  saveAddresses() {
    this.save(KEYS.ADDRESSES, this.addresses);
    window.dispatchEvent(new CustomEvent("addresses-updated", { detail: { addresses: this.addresses } }));
  }

  getOrders() {
    return this.orders;
  }

  addOrder(orderData) {
    this.orders.unshift(orderData);
    this.save(KEYS.ORDERS, this.orders);
    this.clearCart();
  }
}

// Global Currency Formatter
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
}

// Export single instance
window.styleHubStore = new Store();

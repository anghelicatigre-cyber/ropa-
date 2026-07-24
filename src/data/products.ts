import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-nike-1',
    name: 'Nike Sportswear Tech Fleece Oversized Hoodie',
    brand: 'Nike',
    category: 'Hoodies',
    price: 135,
    originalPrice: 160,
    rating: 4.9,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=800&auto=format&fit=crop',
    badge: 'BESTSELLER',
    description: 'Smooth on both sides, Tech Fleece offers premium warmth and an elevated urban look without adding weight or bulk. Features bonded zip sleeve pocket and relaxed drop-shoulder streetwear fit.',
    features: [
      '66% Cotton / 34% Polyester Tech Fleece',
      'Zippered sleeve pocket for secure storage',
      '4-panel double-lined hood with adjustable drawstring',
      'Ribbed cuffs and loose dropped-shoulder design'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Obsidian Black', hex: '#0F0F0F' },
      { name: 'Heather Gray', hex: '#6E7278' },
      { name: 'Crimson Red', hex: '#B91C1C' }
    ],
    inStock: true,
    stockCount: 8,
    material: 'Premium Tech Fleece Blend',
    sku: 'NK-TF-01-BLK'
  },
  {
    id: 'prod-adidas-1',
    name: 'Adidas Originals Adicolor Trefoil Oversized Graphic Tee',
    brand: 'Adidas',
    category: 'T-Shirts',
    price: 45,
    originalPrice: 55,
    rating: 4.7,
    reviewsCount: 98,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop',
    badge: 'NEW DROP',
    description: 'Embrace vintage athletic energy with this heavy-grade 100% organic cotton tee featuring the iconic trefoil graphic print on the back and minimal chest embroidery.',
    features: [
      '100% Heavyweight Cotton Single Jersey',
      'Ribbed crewneck collar with reinforced seam',
      'Relaxed boxy streetwear silhouette',
      'Eco-friendly sustainable Better Cotton Initiative material'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Pure White', hex: '#FFFFFF' },
      { name: 'Midnight Charcoal', hex: '#1C1C1E' },
      { name: 'Olive Drab', hex: '#3F483A' }
    ],
    inStock: true,
    stockCount: 15,
    material: '100% Heavyweight Organic Cotton',
    sku: 'AD-TR-02-WHT'
  },
  {
    id: 'prod-puma-1',
    name: 'Puma T7 Iconic Track Jacket - Electric Red Edition',
    brand: 'Puma',
    category: 'Jackets',
    price: 95,
    originalPrice: 120,
    rating: 4.8,
    reviewsCount: 64,
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',
    badge: 'SALE 30%',
    description: 'Straight from the archives, the T7 track jacket features contrast 7cm stripe panels along the shoulders and sleeves for unmistakable retro sportswear flair.',
    features: [
      '59% Recycled Polyester, 41% Cotton double-knit',
      'Full-zip closure with high stand-up ribbed collar',
      'Dual side zip pockets for essentials',
      'Embroidered Puma Archive No. 1 Logo on chest'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Electric Red', hex: '#E50914' },
      { name: 'Deep Black', hex: '#000000' }
    ],
    inStock: true,
    stockCount: 5,
    material: 'Double-Knit Polyester/Cotton Blend',
    sku: 'PM-T7-03-RED'
  },
  {
    id: 'prod-ua-1',
    name: 'Under Armour Unstoppable Utility Cargo Pants',
    brand: 'Under Armour',
    category: 'Pants',
    price: 110,
    rating: 4.9,
    reviewsCount: 82,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?q=80&w=800&auto=format&fit=crop',
    badge: 'HOT',
    description: 'Stretch-woven fabric engineered with UA Storm technology repels water without sacrificing breathability. Built with tactical zip cargo pockets and adjustable bungee ankle cuffs.',
    features: [
      'UA Storm water-repellent technology',
      '4-way stretch fabric moves better in every direction',
      'Bungee cinch cord at leg openings for customizable look',
      'Ergonomic multi-pocket design including secure zip cargos'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Tactical Black', hex: '#111111' },
      { name: 'Castlerock Gray', hex: '#4A4E53' }
    ],
    inStock: true,
    stockCount: 12,
    material: '87% Polyester / 13% Elastane Stretch Woven',
    sku: 'UA-CG-04-BLK'
  },
  {
    id: 'prod-nike-2',
    name: 'Nike ACG Therma-FIT "Rope De Dope" Puffer Jacket',
    brand: 'Nike',
    category: 'Jackets',
    price: 210,
    originalPrice: 250,
    rating: 5.0,
    reviewsCount: 53,
    image: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=800&auto=format&fit=crop',
    badge: 'LIMITED',
    description: 'All Conditions Gear insulating power jacket designed for winter streetwear styling. Packed with water-repellent ripstop shell and lightweight PrimaLoft thermal insulation.',
    features: [
      'Therma-FIT technology regulates natural body warmth',
      'Water-repellent ripstop fabric for weather protection',
      'Packs down neatly into inside chest pocket',
      'ACG carabiner clip attached at pocket'
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Obsidian Black', hex: '#0A0A0A' },
      { name: 'Volt Orange', hex: '#EA580C' }
    ],
    inStock: true,
    stockCount: 3,
    material: '100% Nylon Ripstop with PrimaLoft Fill',
    sku: 'NK-ACG-05-BLK'
  },
  {
    id: 'prod-adidas-2',
    name: 'Adidas Y-3 Tech Heavyweight Pullover Hoodie',
    brand: 'Adidas',
    category: 'Hoodies',
    price: 180,
    rating: 4.8,
    reviewsCount: 39,
    image: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    badge: 'NEW DROP',
    description: 'Collaborative high-fashion utility hoodie blending avant-garde Japanese tailoring with classic three-stripes performance minimalism.',
    features: [
      '450 GSM Ultra-heavy organic French terry cotton',
      'Minimalist tone-on-tone matte Y-3 chest signature',
      'Deep crossover storm hood with concealed drawcords',
      'Kangaroo pocket with inner waterproof zip compartment'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Matte Charcoal', hex: '#1E1E22' },
      { name: 'Off-White', hex: '#E2E2D8' }
    ],
    inStock: true,
    stockCount: 7,
    material: '450 GSM Heavy French Terry Cotton',
    sku: 'AD-Y3-06-CHR'
  },
  {
    id: 'prod-puma-2',
    name: 'Puma Downtown Streetwear Graphic Oversized Tee',
    brand: 'Puma',
    category: 'T-Shirts',
    price: 40,
    originalPrice: 50,
    rating: 4.6,
    reviewsCount: 76,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    badge: 'BESTSELLER',
    description: 'Expressive urban graphic short sleeve shirt with graffiti-inspired retro branding across the back and lightweight breathable cotton feel.',
    features: [
      '100% Breathable combed jersey cotton',
      'Distressed high-density rubber puff print',
      'Dropped shoulder seams for authentic skate fit',
      'Pre-shrunk fabric maintains shape after washing'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Pitch Black', hex: '#0D0D0D' },
      { name: 'Electric Red', hex: '#E50914' }
    ],
    inStock: true,
    stockCount: 18,
    material: '100% Combed Cotton Jersey',
    sku: 'PM-DT-07-BLK'
  },
  {
    id: 'prod-ua-2',
    name: 'Under Armour Project Rock Heavyweight Track Sweatpants',
    brand: 'Under Armour',
    category: 'Pants',
    price: 90,
    rating: 4.9,
    reviewsCount: 110,
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop',
    badge: 'HOT',
    description: 'Approved by Dwayne Johnson, these durable fleece pants deliver maximum comfort for heavy training sessions or street lounging.',
    features: [
      'Ultra-soft 80% Cotton / 20% Polyester blend fleece',
      'Brushed interior for extra warmth without extra weight',
      'Encased elastic waistband with external drawcord',
      'Signature Brahma Bull embroidered patch at side thigh'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Carbon Gray', hex: '#333336' },
      { name: 'Obsidian Black', hex: '#080808' }
    ],
    inStock: true,
    stockCount: 10,
    material: 'Heavyweight Cotton-Blend Fleece',
    sku: 'UA-PR-08-GRY'
  },
  {
    id: 'prod-nike-3',
    name: 'Nike Dri-FIT ADV Run Division Reflective Windrunner',
    brand: 'Nike',
    category: 'Jackets',
    price: 165,
    originalPrice: 195,
    rating: 4.8,
    reviewsCount: 47,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop',
    badge: 'SALE 30%',
    description: 'Ultra-lightweight wind jacket engineered with advanced moisture-wicking Dri-FIT ADV and 360-degree reflective accents for night visibility.',
    features: [
      'Advanced Dri-FIT ADV moisture-management weave',
      '360-degree high-visibility 3M reflective chevron graphics',
      'Laser-cut ventilation grid along upper spine',
      'Concealed zip pockets and stowable hood system'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Cyber Black/Reflective', hex: '#1A1A1A' },
      { name: 'Volt Yellow Accent', hex: '#EAB308' }
    ],
    inStock: true,
    stockCount: 6,
    material: '100% Recycled Polyester Ripstop',
    sku: 'NK-DF-09-REF'
  },
  {
    id: 'prod-adidas-3',
    name: 'Adidas Originals Firebird Primeblue Track Pants',
    brand: 'Adidas',
    category: 'Pants',
    price: 80,
    rating: 4.7,
    reviewsCount: 125,
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop',
    badge: 'BESTSELLER',
    description: 'An evergreen silhouette in sportswear history. Made with Parley Ocean Plastic recycled tricot fabric and standard 3-Stripes running down each side leg.',
    features: [
      '100% Recycled Polyester Tricot shiny fabric',
      'Elastic waist with inner drawstring adjusters',
      'Ankle leg zips for easy on and off over footwear',
      'Zip side seam hand pockets'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Core Black', hex: '#050505' },
      { name: 'Sport Red', hex: '#DC2626' }
    ],
    inStock: true,
    stockCount: 14,
    material: '100% Recycled Shiny Tricot',
    sku: 'AD-FB-10-BLK'
  },
  {
    id: 'prod-puma-3',
    name: 'Puma x Pleasures Motorsport Thermal Long Sleeve',
    brand: 'Puma',
    category: 'T-Shirts',
    price: 65,
    originalPrice: 85,
    rating: 4.9,
    reviewsCount: 31,
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop',
    badge: 'LIMITED',
    description: 'Exclusive streetwear collaboration merging high-octane Formula 1 motorsports graphics with LA underground punk aesthetic.',
    features: [
      'Textured waffle-knit thermal cotton fabric',
      'Custom racing badge prints on sleeves and chest',
      'Thumbhole cuffs for tactical streetwear layer',
      'Co-branded woven clip label at hem'
    ],
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Stealth Black', hex: '#121212' },
      { name: 'Bone White', hex: '#F3F3ED' }
    ],
    inStock: true,
    stockCount: 4,
    material: '100% Heavy Waffle Cotton',
    sku: 'PM-PL-11-BLK'
  },
  {
    id: 'prod-ua-3',
    name: 'Under Armour Seamless HeatGear Compressed Base Layer',
    brand: 'Under Armour',
    category: 'T-Shirts',
    price: 55,
    rating: 4.8,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    badge: 'NEW DROP',
    description: 'Seamless knit construction targeted to body-mapped mesh ventilation zones. Gives a second-skin feel and instant muscle recovery support.',
    features: [
      'Nearly seamless construction eliminates chafing',
      '4-way stretch construction moves better in every direction',
      'Anti-odor technology prevents growth of odor-causing microbes',
      'Engineered mesh panels placed where you need heat release'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Iron Gray', hex: '#262626' },
      { name: 'Electric Red', hex: '#E50914' }
    ],
    inStock: true,
    stockCount: 16,
    material: '51% Polyester / 49% Nylon Knit',
    sku: 'UA-HG-12-GRY'
  }
];

export const CATEGORIES = [
  { id: 'All', name: 'All Collection', icon: 'Sparkles' },
  { id: 'Hoodies', name: 'Hoodies & Sweats', icon: 'Shirt' },
  { id: 'T-Shirts', name: 'T-Shirts & Tops', icon: 'Tag' },
  { id: 'Jackets', name: 'Jackets & Outerwear', icon: 'Zap' },
  { id: 'Pants', name: 'Pants & Joggers', icon: 'Layers' }
];

export const BRANDS = [
  {
    name: 'Nike',
    tagline: 'JUST DO IT.',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg',
    heroAccent: 'from-red-600/20 to-zinc-900',
    description: 'Innovative athletic wear and high-heat streetwear icons like Tech Fleece and ACG.'
  },
  {
    name: 'Adidas',
    tagline: 'IMPOSSIBLE IS NOTHING.',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg',
    heroAccent: 'from-blue-600/20 to-zinc-900',
    description: 'Archive tracksuits, Y-3 luxury streetwear, and classic 3-stripes heritage.'
  },
  {
    name: 'Puma',
    tagline: 'FOREVER. FASTER.',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/en/d/d3/Puma_logo.svg',
    heroAccent: 'from-emerald-600/20 to-zinc-900',
    description: 'Retro T7 track jackets, motorsport collaborations, and bold urban streetwear.'
  },
  {
    name: 'Under Armour',
    tagline: 'PROTECT THIS HOUSE.',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Under_armour_logo.svg',
    heroAccent: 'from-red-600/20 to-zinc-900',
    description: 'Heavyweight technical fleece, utility cargo pants, and high-performance base layers.'
  }
];

export const LOOKBOOK_ITEMS = [
  {
    id: 'lb-1',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
    title: 'NIGHT DIVISION FIT',
    author: '@marcus_street',
    brand: 'Nike x ACG',
    likes: 1240,
    productId: 'prod-nike-1'
  },
  {
    id: 'lb-2',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop',
    title: 'RED DROP T7 STYLE',
    author: '@elena_urban',
    brand: 'Puma Motorsport',
    likes: 980,
    productId: 'prod-puma-1'
  },
  {
    id: 'lb-3',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop',
    title: 'HEAVYWEIGHT Y-3 DRIP',
    author: '@kenji_tokyo',
    brand: 'Adidas Y-3',
    likes: 2150,
    productId: 'prod-adidas-2'
  },
  {
    id: 'lb-4',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop',
    title: 'TACTICAL UTILITY FIT',
    author: '@sara_hype',
    brand: 'Under Armour Storm',
    likes: 1890,
    productId: 'prod-ua-1'
  }
];

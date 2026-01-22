export interface Shop {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  address: string;
  email?: string;
  founded: number;
  themeColor: string;
  logo?: string;
  image?: string;
  status: "active" | "inactive";
  viewCount: number;
  productCount: number;
  createdAt: string;
}

export const shops: Shop[] = [
  {
    slug: "ahmed-garments",
    name: "Ahmed Garments",
    tagline: "Premium Pakistani Fashion Since 1995",
    description: `Ahmed Garments has been serving the community with authentic Pakistani fashion for nearly three decades. We specialize in high-quality fabrics, traditional designs, and contemporary styles that honor our cultural heritage while embracing modern aesthetics.

Our commitment to excellence means every piece is carefully curated to meet the highest standards of quality and craftsmanship. From everyday wear to special occasion attire, we provide clothing that makes you feel confident and comfortable.

Visit our shop to experience personalized service, expert tailoring recommendations, and a collection that celebrates the rich diversity of Pakistani fashion.`,
    phone: "+923001234567",
    whatsapp: "+923001234567",
    address: "Shop #45, Tariq Road, Karachi",
    email: "info@ahmedgarments.com",
    founded: 1995,
    themeColor: "#2563EB",
    status: "active",
    viewCount: 2840,
    productCount: 156,
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    slug: "tech-hub",
    name: "Tech Hub",
    tagline: "Your Gateway to Cutting-Edge Technology",
    description: `Tech Hub is your premier destination for the latest in consumer electronics and technology solutions. From smartphones and laptops to smart home devices and gaming accessories, we offer an extensive selection of products from top brands.

Our expert team provides personalized consultation to help you find the perfect tech solutions for your needs and budget. Whether you're a tech enthusiast or just looking to upgrade your digital lifestyle, we're here to guide you every step of the way.`,
    phone: "+922112345678",
    whatsapp: "+923001234568",
    address: "Block A, Clifton, Karachi",
    email: "contact@techhub.pk",
    founded: 2018,
    themeColor: "#3B82F6",
    status: "active",
    viewCount: 1920,
    productCount: 89,
    createdAt: "2024-02-03T14:20:00Z",
  },
  {
    slug: "cafe-delight",
    name: "Cafe Delight",
    tagline: "Where Every Cup Tells a Story",
    description: `Cafe Delight brings you the finest coffee experience in the heart of the city. We source our beans from local farmers and roast them to perfection to bring out their unique flavors and aromas.

Our cozy atmosphere, combined with our commitment to quality and service, makes us the perfect place to work, meet friends, or simply enjoy a moment of peace. From our signature blends to artisan pastries, every item on our menu is crafted with love and attention to detail.`,
    phone: "+922198765432",
    whatsapp: "+923001234569",
    address: "Zainab Market, Saddar, Karachi",
    email: "hello@cafedelight.pk",
    founded: 2019,
    themeColor: "#D97706",
    status: "active",
    viewCount: 1456,
    productCount: 24,
    createdAt: "2024-01-28T09:15:00Z",
  },
  {
    slug: "craft-studio",
    name: "Craft Studio",
    tagline: "Handmade with Love, Crafted with Care",
    description: `Craft Studio is a creative haven where traditional craftsmanship meets contemporary design. We specialize in unique handmade items including jewelry, home decor, textiles, and art pieces.

Each item in our collection tells a story of skilled artisans who pour their creativity and passion into every piece. We believe in supporting local craftspeople and preserving traditional techniques while creating modern, functional art that enhances your living space.`,
    phone: "+923009876543",
    whatsapp: "+923001234570",
    address: "Doodh Ka Phatak, Lahore",
    email: "art@craftstudio.pk",
    founded: 2020,
    themeColor: "#7C3AED",
    status: "active",
    viewCount: 875,
    productCount: 42,
    createdAt: "2024-02-10T16:45:00Z",
  },
  {
    slug: "beauty-box",
    name: "Beauty Box",
    tagline: "Glow Naturally, Feel Confidently Beautiful",
    description: `Beauty Box is your one-stop destination for premium beauty and skincare products. We curate the finest selection of cosmetics, skincare treatments, and beauty accessories from both international brands and local artisans.

Our knowledgeable beauty consultants are dedicated to helping you discover products that enhance your natural beauty and boost your confidence. From everyday essentials to special occasion makeup, we have everything you need to look and feel your absolute best.`,
    phone: "+922134567890",
    whatsapp: "+923001234571",
    address: "Model Town, Lahore",
    email: "info@beautybox.pk",
    founded: 2021,
    themeColor: "#EC4899",
    status: "inactive",
    viewCount: 1205,
    productCount: 67,
    createdAt: "2024-01-20T11:30:00Z",
  },
  {
    slug: "book-nook",
    name: "Book Nook",
    tagline: "Discover Stories, Find Yourself",
    description: `Book Nook is a paradise for book lovers and knowledge seekers. We offer an extensive collection of books across all genres, from classic literature to contemporary fiction, non-fiction, academic texts, and children's books.

Our welcoming space hosts regular book clubs, author readings, and literary events that bring the community together. Whether you're looking for your next great read or seeking a quiet place to browse and discover new authors, Book Nook is your literary home away from home.`,
    phone: "+922187654321",
    whatsapp: "+923001234572",
    address: "University Road, Peshawar",
    email: "books@booknook.pk",
    founded: 2017,
    themeColor: "#059669",
    status: "active",
    viewCount: 634,
    productCount: 120,
    createdAt: "2024-02-15T13:20:00Z",
  },
  {
    slug: "fitness-first",
    name: "Fitness First",
    tagline: "Your Journey to a Healthier You Starts Here",
    description: `Fitness First is more than just a gym – it's a complete wellness destination. We provide state-of-the-art equipment, expert personal training, group fitness classes, and nutrition guidance to help you achieve your health and fitness goals.

Our certified trainers and nutritionists work with you to create personalized programs that fit your lifestyle and preferences. From beginner-friendly workouts to advanced training regimens, we have the expertise and facilities to support your fitness journey every step of the way.`,
    phone: "+923215678901",
    whatsapp: "+923001234573",
    address: "DHA Phase 6, Islamabad",
    email: "info@fitnessfirst.pk",
    founded: 2019,
    themeColor: "#DC2626",
    status: "active",
    viewCount: 1567,
    productCount: 18,
    createdAt: "2024-01-25T08:45:00Z",
  },
  {
    slug: "home-comforts",
    name: "Home Comforts",
    tagline: "Make Your House a Home",
    description: `Home Comforts specializes in creating beautiful, functional living spaces through carefully curated furniture, decor, and home accessories. From contemporary pieces to traditional designs, we offer options for every style and budget.

Our team understands that your home is your sanctuary, and we're passionate about helping you create spaces that reflect your personality and lifestyle. We provide design consultation services to help you visualize and plan your perfect living environment.`,
    phone: "+924212345678",
    whatsapp: "+923001234574",
    address: "Bahria Town, Rawalpindi",
    email: "design@homecomforts.pk",
    founded: 2020,
    themeColor: "#0891B2",
    status: "inactive",
    viewCount: 987,
    productCount: 93,
    createdAt: "2024-02-05T15:10:00Z",
  },
];

export function getShopBySlug(slug: string): Shop | undefined {
  return shops.find((shop) => shop.slug === slug);
}

export function getAllShops(): Shop[] {
  return shops;
}

export function getShopsByStatus(status: "active" | "inactive"): Shop[] {
  return shops.filter(shop => shop.status === status);
}

export function getShopStats() {
  const totalShops = shops.length;
  const activeShops = shops.filter(shop => shop.status === "active").length;
  const inactiveShops = totalShops - activeShops;
  const totalViews = shops.reduce((sum, shop) => sum + shop.viewCount, 0);
  const totalProducts = shops.reduce((sum, shop) => sum + shop.productCount, 0);
  
  return {
    totalShops,
    activeShops,
    inactiveShops,
    totalViews,
    totalProducts,
    avgViewsPerShop: Math.round(totalViews / totalShops),
    avgProductsPerShop: Math.round(totalProducts / totalShops)
  };
}

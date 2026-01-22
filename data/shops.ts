export interface Shop {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  address: string;
  founded: number;
  themeColor: string;
  logo?: string;
  image?: string;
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
    founded: 1995,
    themeColor: "#2563EB",
  },
];

export function getShopBySlug(slug: string): Shop | undefined {
  return shops.find((shop) => shop.slug === slug);
}

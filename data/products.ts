export interface Product {
  id: string;
  shopSlug: string;
  name: string;
  price: number;
  currency: string;
  description: string;
  image?: string;
  discount?: number;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    shopSlug: "ahmed-garments",
    name: "Premium Cotton Kurta",
    price: 3500,
    currency: "Rs.",
    description: "Handcrafted cotton kurta with intricate embroidery. Perfect for casual and semi-formal occasions. Available in multiple sizes and colors.",
    image: "#3B82F6",
    inStock: true,
  },
  {
    id: "2",
    shopSlug: "ahmed-garments",
    name: "Silk Dupatta",
    price: 1200,
    currency: "Rs.",
    description: "Elegant silk dupatta with delicate border work. Complements traditional and modern outfits beautifully.",
    image: "#EC4899",
    discount: 20,
    inStock: true,
  },
  {
    id: "3",
    shopSlug: "ahmed-garments",
    name: "Embroidered Shawl",
    price: 4500,
    currency: "Rs.",
    description: "Luxurious shawl with traditional embroidery. Perfect for winter evenings and special occasions.",
    image: "#8B5CF6",
    inStock: true,
  },
  {
    id: "4",
    shopSlug: "ahmed-garments",
    name: "Lawn Suit Set",
    price: 2800,
    currency: "Rs.",
    description: "Breathable lawn fabric three-piece suit. Ideal for summer wear with vibrant prints and comfortable fit.",
    image: "#10B981",
    discount: 15,
    inStock: true,
  },
  {
    id: "5",
    shopSlug: "ahmed-garments",
    name: "Pashmina Stole",
    price: 1800,
    currency: "Rs.",
    description: "Soft pashmina stole in neutral tones. Versatile accessory that adds elegance to any outfit.",
    image: "#F59E0B",
    inStock: true,
  },
  {
    id: "6",
    shopSlug: "ahmed-garments",
    name: "Formal Waistcoat",
    price: 2200,
    currency: "Rs.",
    description: "Tailored waistcoat for formal occasions. Crafted from premium fabric with impeccable finishing.",
    image: "#6366F1",
    inStock: true,
  },
  {
    id: "7",
    shopSlug: "ahmed-garments",
    name: "Traditional Khussa",
    price: 1500,
    currency: "Rs.",
    description: "Handmade leather khussa with traditional embellishments. Comfortable and stylish footwear for all occasions.",
    image: "#EF4444",
    discount: 10,
    inStock: true,
  },
  {
    id: "8",
    shopSlug: "ahmed-garments",
    name: "Designer Shalwar Kameez",
    price: 5200,
    currency: "Rs.",
    description: "Premium designer shalwar kameez with contemporary cuts and traditional motifs. Statement piece for special events.",
    image: "#14B8A6",
    inStock: true,
  },
];

export function getProductsByShopSlug(shopSlug: string): Product[] {
  return products.filter((product) => product.shopSlug === shopSlug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

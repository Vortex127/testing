import { notFound } from "next/navigation";
import { getShopBySlug, shops } from "@/data/shops";
import { getProductsByShopSlug } from "@/data/products";
import ShopLayout from "@/app/components/layout/ShopLayout";

export async function generateStaticParams() {
  return shops.map((shop) => ({
    slug: shop.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const shop = getShopBySlug(slug);

  if (!shop) {
    return {
      title: "Shop Not Found",
    };
  }

  return {
    title: `${shop.name} - ${shop.tagline}`,
    description: shop.description,
  };
}

export default async function ShopPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const shop = getShopBySlug(slug);

  if (!shop) {
    notFound();
  }

  const products = getProductsByShopSlug(slug);

  return <ShopLayout shop={shop} products={products} />;
}

import React from "react";
import Navbar from "../shop/Navbar";
import Hero from "../shop/Hero";
import About from "../shop/About";
import Products from "../shop/Products";
import Contact from "../shop/Contact";
import Footer from "../shop/Footer";
import { Shop } from "@/data/shops";
import { Product } from "@/data/products";

interface ShopLayoutProps {
  shop: Shop;
  products: Product[];
}

export default function ShopLayout({ shop, products }: ShopLayoutProps) {
  return (
    <div className="min-h-screen">
      <Navbar shopName={shop.name} themeColor={shop.themeColor} />
      <Hero
        shopName={shop.name}
        tagline={shop.tagline}
        founded={shop.founded}
        themeColor={shop.themeColor}
        products={products}
      />
      <About
        shopName={shop.name}
        description={shop.description}
        themeColor={shop.themeColor}
      />
      <Products products={products} themeColor={shop.themeColor} />
      <Contact
        phone={shop.phone}
        whatsapp={shop.whatsapp}
        address={shop.address}
        themeColor={shop.themeColor}
      />
      <Footer
        shopName={shop.name}
        tagline={shop.tagline}
        themeColor={shop.themeColor}
      />
    </div>
  );
}

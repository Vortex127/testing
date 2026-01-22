"use client";

import React from "react";
import Container from "../shared/Container";
import Button from "../shared/Button";
import { Product } from "@/data/products";

interface HeroProps {
  shopName: string;
  tagline: string;
  founded: number;
  themeColor: string;
  products: Product[];
}

export default function Hero({
  shopName,
  tagline,
  founded,
  themeColor,
  products,
}: HeroProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const featuredProducts = products.slice(0, 3);

  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden grain-texture"
      style={{
        background: `linear-gradient(135deg, white 0%, ${themeColor}08 100%)`,
      }}
    >
      <div
        className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-20 animate-blob"
        style={{ backgroundColor: themeColor }}
      />
      <div
        className="absolute bottom-20 left-10 w-96 h-96 rounded-full opacity-10 animate-blob"
        style={{ backgroundColor: themeColor, animationDelay: "2s" }}
      />

      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-soft">
              <svg
                className="w-5 h-5"
                style={{ color: themeColor }}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium text-gray-700">
                Trusted since {founded}
              </span>
            </div>

            <div className="space-y-4">
              <h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight"
                style={{ color: themeColor }}
              >
                {shopName}
              </h1>
              <p className="text-2xl md:text-3xl text-gray-600 font-light text-balance">
                {tagline}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                themeColor={themeColor}
                size="lg"
                onClick={() => scrollToSection("products")}
              >
                Browse Products
              </Button>
              <Button
                variant="outline"
                size="lg"
                themeColor={themeColor}
                onClick={() => scrollToSection("contact")}
              >
                Contact Us
              </Button>
            </div>
          </div>

          <div className="relative h-[400px] md:h-[500px] animate-fade-in-up stagger-2">
            <div className="absolute inset-0 flex items-center justify-center">
              {featuredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="absolute w-48 h-60 md:w-56 md:h-72 bg-white rounded-2xl shadow-deep overflow-hidden animate-orbit"
                  style={{
                    animationDelay: `${index * 6.67}s`,
                  }}
                >
                  <div
                    className="w-full h-3/4"
                    style={{ backgroundColor: product.image }}
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-sm md:text-base truncate">
                      {product.name}
                    </h3>
                    <p
                      className="text-lg md:text-xl font-bold mt-1"
                      style={{ color: themeColor }}
                    >
                      {product.currency} {product.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-16 animate-pulse-slow">
          <button
            onClick={() => scrollToSection("about")}
            className="text-gray-400 hover:text-gray-600 transition-colors focus-ring"
            aria-label="Scroll to about section"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </button>
        </div>
      </Container>
    </section>
  );
}

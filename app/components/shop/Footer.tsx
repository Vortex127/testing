"use client";

import React from "react";
import Link from "next/link";
import Container from "../shared/Container";

interface FooterProps {
  shopName: string;
  tagline: string;
  themeColor: string;
}

export default function Footer({ shopName, tagline, themeColor }: FooterProps) {
  const currentYear = new Date().getFullYear();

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

  return (
    <footer className="bg-[#1E293B] text-[#E2E8F0]">
      <div
        className="h-1 w-full"
        style={{ backgroundColor: themeColor }}
      />

      <Container>
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: themeColor }}
                >
                  {shopName.charAt(0)}
                </div>
                <span className="text-xl font-bold">{shopName}</span>
              </div>
              <p className="text-gray-400">{tagline}</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {["products", "about", "contact"].map((section) => (
                  <li key={section}>
                    <button
                      onClick={() => scrollToSection(section)}
                      className="text-gray-400 hover:text-white transition-colors capitalize hover:underline focus-ring"
                      style={{
                        textDecorationColor: themeColor,
                      }}
                    >
                      {section}
                    </button>
                  </li>
                ))}
                <li>
                  <button className="text-gray-400 hover:text-white transition-colors hover:underline focus-ring">
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Powered By</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: "#0F766E" }}
                  >
                    W
                  </div>
                  <span className="font-medium">WorkableHub</span>
                </div>
                <p className="text-sm text-gray-400">
                  Professional e-commerce platform for local businesses
                </p>
                <Link
                  href="/"
                  className="inline-flex items-center text-sm font-medium transition-colors hover:underline"
                  style={{ color: themeColor }}
                >
                  Create your own shop →
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 py-6">
          <p className="text-center text-sm text-gray-400">
            © {currentYear} {shopName}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}

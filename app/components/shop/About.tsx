"use client";

import React, { useEffect, useRef } from "react";
import Container from "../shared/Container";

interface AboutProps {
  shopName: string;
  description: string;
  themeColor: string;
}

export default function About({ shopName, description, themeColor }: AboutProps) {
  const paragraphsRef = useRef<(HTMLParagraphElement | null)[]>([]);
  const imageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    paragraphsRef.current.forEach((p) => {
      if (p) observer.observe(p);
    });

    if (imageRef.current) observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  const paragraphs = description.split("\n\n").filter((p) => p.trim());

  return (
    <section id="about" className="py-20 md:py-32 relative gradient-radial">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-16 animate-fade-in-up"
            style={{ color: themeColor }}
          >
            About {shopName}
          </h2>

          <div className="relative">
            <div
              ref={imageRef}
              className="float-right ml-8 mb-8 w-64 h-64 md:w-80 md:h-80 rounded-2xl shadow-deep transform rotate-2 hover:rotate-0 transition-transform duration-500 opacity-0"
              style={{
                background: `linear-gradient(135deg, ${themeColor}40 0%, ${themeColor}20 100%)`,
              }}
            />

            <div className="space-y-6 text-lg leading-relaxed text-gray-700">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  ref={(el) => {
                    paragraphsRef.current[index] = el;
                  }}
                  className="opacity-0"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

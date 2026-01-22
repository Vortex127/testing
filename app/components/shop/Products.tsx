"use client";

import React, { useState, useEffect, useRef } from "react";
import Container from "../shared/Container";
import Card from "../shared/Card";
import Button from "../shared/Button";
import Badge from "../shared/Badge";
import Modal from "../shared/Modal";
import { Product } from "@/data/products";

interface ProductsProps {
  products: Product[];
  themeColor: string;
}

export default function Products({ products, themeColor }: ProductsProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const productsRef = useRef<(HTMLDivElement | null)[]>([]);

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

    productsRef.current.forEach((p) => {
      if (p) observer.observe(p);
    });

    return () => observer.disconnect();
  }, [products]);

  const handleAddToCart = () => {
    alert(`Added ${quantity}x ${selectedProduct?.name} to cart!`);
    setSelectedProduct(null);
    setQuantity(1);
  };

  if (products.length === 0) {
    return (
      <section id="products" className="py-20 md:py-32 bg-gray-50">
        <Container>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-16"
            style={{ color: themeColor }}
          >
            Our Products
          </h2>
          <div className="flex flex-col items-center justify-center py-20 space-y-6">
            <div
              className="w-32 h-32 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${themeColor}20` }}
            >
              <svg
                className="w-16 h-16"
                style={{ color: themeColor }}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Products Coming Soon!</h3>
            <p className="text-lg text-gray-600 text-center max-w-md">
              We&apos;re currently updating our inventory. Check back soon to see our amazing collection.
            </p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section id="products" className="py-20 md:py-32 bg-gray-50">
      <Container>
        <h2
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-16 animate-fade-in-up"
          style={{ color: themeColor }}
        >
          Our Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              ref={(el) => {
                productsRef.current[index] = el;
              }}
              className={`opacity-0 ${index === 0 ? "md:col-span-2" : ""}`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <Card
                padding="none"
                hover
                className="h-full group cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative overflow-hidden rounded-t-xl">
                  <div
                    className={`w-full ${
                      index === 0 ? "h-80" : "h-64"
                    } transition-transform duration-300 group-hover:scale-105`}
                    style={{ backgroundColor: product.image }}
                  />
                  {product.discount && (
                    <div className="absolute top-4 right-4">
                      <Badge variant="discount">{product.discount}% OFF</Badge>
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {product.name}
                    </h3>
                    <p
                      className="text-2xl font-bold"
                      style={{ color: themeColor }}
                    >
                      {product.currency} {product.price.toLocaleString()}
                    </p>
                  </div>

                  <Button
                    themeColor={themeColor}
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(product);
                    }}
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Add to Cart
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </Container>

      <Modal
        isOpen={!!selectedProduct}
        onClose={() => {
          setSelectedProduct(null);
          setQuantity(1);
        }}
        title={selectedProduct?.name}
        size="lg"
      >
        {selectedProduct && (
          <div className="grid md:grid-cols-2 gap-8">
            <div
              className="w-full h-96 rounded-xl"
              style={{ backgroundColor: selectedProduct.image }}
            />

            <div className="space-y-6">
              <div>
                <p
                  className="text-3xl font-bold mb-4"
                  style={{ color: themeColor }}
                >
                  {selectedProduct.currency}{" "}
                  {selectedProduct.price.toLocaleString()}
                </p>
                {selectedProduct.discount && (
                  <Badge variant="discount">{selectedProduct.discount}% OFF</Badge>
                )}
              </div>

              <p className="text-gray-700 leading-relaxed">
                {selectedProduct.description}
              </p>

              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  Quantity
                </label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg border-2 border-gray-200 flex items-center justify-center hover:border-gray-300 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="text-xl font-semibold w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-lg border-2 border-gray-200 flex items-center justify-center hover:border-gray-300 transition-colors"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <Button
                themeColor={themeColor}
                className="w-full"
                size="lg"
                onClick={handleAddToCart}
              >
                Add to Cart
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

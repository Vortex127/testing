"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Shop } from "@/data/shops";

interface ActionsDropdownProps {
  shop: Shop;
  onDelete: (shop: Shop) => void;
}

export default function ActionsDropdown({ shop, onDelete }: ActionsDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDelete = () => {
    onDelete(shop);
    setIsOpen(false);
  };

  const menuItems = [
    {
      label: "View",
      icon: "👁️",
      href: `/shop/${shop.slug}`,
      external: false,
    },
    {
      label: "Edit",
      icon: "✏️",
      href: `/admin/shops/${shop.slug}/edit`,
      external: false,
    },
    {
      label: shop.status === "active" ? "Deactivate" : "Activate",
      icon: shop.status === "active" ? "⏸️" : "✅",
      onClick: () => {
        // Toggle shop status
        console.log(`Toggling shop status: ${shop.slug}`);
        setIsOpen(false);
      },
      external: false,
    },
    {
      label: "Delete",
      icon: "🗑️",
      onClick: handleDelete,
      external: false,
      destructive: true,
    },
  ];

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        className="p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors duration-200"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Actions menu"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <svg
          className="h-5 w-5 text-gray-400"
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-deep border border-gray-200 py-1 z-10 animate-fade-in">
          {menuItems.map((item, index) => (
            <div key={index}>
              {item.href ? (
                <Link
                  href={item.href}
                  className={`group flex items-center px-4 py-2 text-sm transition-colors duration-200 ${
                    item.destructive
                      ? "text-red-700 hover:bg-red-50"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="mr-3 text-base" aria-hidden="true">
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              ) : (
                <button
                  onClick={item.onClick}
                  className={`group flex w-full items-center px-4 py-2 text-sm transition-colors duration-200 ${
                    item.destructive
                      ? "text-red-700 hover:bg-red-50"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span className="mr-3 text-base" aria-hidden="true">
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
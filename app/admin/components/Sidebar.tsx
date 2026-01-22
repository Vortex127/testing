"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  name: string;
  href: string;
  icon: string;
  isPrimary?: boolean;
}

const navigationItems: NavItem[] = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: "📊",
  },
  {
    name: "Shops",
    href: "/admin/shops",
    icon: "🏪",
  },
  {
    name: "Add New Shop",
    href: "/admin/shops/new",
    icon: "➕",
    isPrimary: true,
  },
  {
    name: "Account",
    href: "/admin/account",
    icon: "👤",
  },
  {
    name: "Settings",
    href: "/admin/settings",
    icon: "⚙️",
  },
  {
    name: "Logout",
    href: "/logout",
    icon: "🚪",
  },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 backdrop-blur-custom lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 z-50 h-full w-60 transform bg-white shadow-medium transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo Area */}
        <div className="flex items-center justify-center h-16 px-4 bg-gradient-to-r from-teal-50 to-cyan-50 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">W</span>
            </div>
            <span className="text-sm font-bold text-gray-900">WorkableHub</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col h-full pt-6 pb-4">
          <div className="flex-1 px-3">
            {navigationItems.slice(0, 3).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => onClose()}
                className={`
                  group flex items-center px-3 py-3 mb-1 text-sm font-medium rounded-lg transition-all duration-200
                  ${item.isPrimary
                    ? "bg-teal-600 text-white hover:bg-teal-700 shadow-soft mx-3 mt-6"
                    : isActive(item.href)
                    ? "bg-teal-50 text-teal-700 border-l-4 border-teal-600"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }
                `}
              >
                <span className="mr-3 text-lg" aria-hidden="true">
                  {item.icon}
                </span>
                {item.name}
              </Link>
            ))}
          </div>

          {/* Bottom Navigation */}
          <div className="px-3 border-t border-gray-200 pt-4">
            {navigationItems.slice(3).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => onClose()}
                className={`
                  group flex items-center px-3 py-3 mb-1 text-sm font-medium rounded-lg transition-all duration-200
                  ${isActive(item.href)
                    ? "bg-teal-50 text-teal-700 border-l-4 border-teal-600"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }
                `}
              >
                <span className="mr-3 text-lg" aria-hidden="true">
                  {item.icon}
                </span>
                {item.name}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
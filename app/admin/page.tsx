"use client";

import React from "react";
import { shops } from "@/data/shops";
import Card from "@/app/components/shared/Card";
import Badge from "@/app/components/shared/Badge";
import Button from "@/app/components/shared/Button";
import Link from "next/link";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  trend?: {
    value: number;
    label: string;
    isPositive: boolean;
  };
}

function StatCard({ title, value, icon, trend }: StatCardProps) {
  return (
    <Card className="relative overflow-hidden" hover>
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
            <span className="text-2xl" aria-hidden="true">
              {icon}
            </span>
          </div>
        </div>
        <div className="ml-5 flex-1">
          <div className="text-2xl font-bold text-gray-900">{value}</div>
          <div className="text-sm text-gray-600">{title}</div>
          {trend && (
            <div
              className={`text-xs font-medium mt-1 flex items-center ${
                trend.isPositive ? "text-emerald-600" : "text-red-600"
              }`}
            >
              <span className="mr-1">
                {trend.isPositive ? "↑" : "↓"}
              </span>
              {trend.value}% {trend.label}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

interface ActivityItemProps {
  shop: string;
  action: string;
  time: string;
  icon: string;
}

function ActivityItem({ shop, action, time, icon }: ActivityItemProps) {
  return (
    <div className="flex items-center space-x-3 py-3 px-4 hover:bg-gray-50 rounded-lg transition-colors duration-200">
      <div className="flex-shrink-0">
        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
          <span className="text-sm">{icon}</span>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">
          {action} <span className="font-semibold">{shop}</span>
        </p>
        <p className="text-xs text-gray-500">{time}</p>
      </div>
    </div>
  );
}

function QuickActionCard({
  title,
  description,
  href,
  variant,
  icon,
}: {
  title: string;
  description: string;
  href: string;
  variant: "primary" | "secondary" | "outline";
  icon: string;
}) {
  return (
    <Link href={href}>
      <Card className="h-32 flex flex-col items-center justify-center text-center hover:shadow-medium transition-all duration-300 group cursor-pointer">
        <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </Card>
    </Link>
  );
}

export default function AdminDashboard() {
  const totalShops = shops.length;
  const activeShops = shops.filter((shop) => shop.status === "active").length;
  const inactiveShops = totalShops - activeShops;
  const totalViews = shops.reduce((sum, shop) => sum + shop.viewCount, 0);

  // Generate recent activity based on shop data
  const recentActivity = [
    {
      shop: "Tech Hub",
      action: "New shop created",
      time: "2 hours ago",
      icon: "🏪",
    },
    {
      shop: "Cafe Delight",
      action: "Shop updated",
      time: "4 hours ago",
      icon: "✏️",
    },
    {
      shop: "Craft Studio",
      action: "Shop activated",
      time: "6 hours ago",
      icon: "✅",
    },
    {
      shop: "Beauty Box",
      action: "Shop deactivated",
      time: "1 day ago",
      icon: "⏸️",
    },
    {
      shop: "Ahmed Garments",
      action: "New product added",
      time: "2 days ago",
      icon: "🛍️",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome back! Here's what's happening with your shops today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Shops"
          value={totalShops}
          icon="🏪"
          trend={{
            value: 12,
            label: "this month",
            isPositive: true,
          }}
        />
        <StatCard
          title="Active Shops"
          value={activeShops}
          icon="✅"
          trend={{
            value: 8,
            label: "this month",
            isPositive: true,
          }}
        />
        <StatCard
          title="Inactive Shops"
          value={inactiveShops}
          icon="⏸️"
          trend={{
            value: 3,
            label: "this month",
            isPositive: false,
          }}
        />
        <StatCard
          title="Total Views"
          value={totalViews.toLocaleString()}
          icon="👁️"
          trend={{
            value: 15,
            label: "this month",
            isPositive: true,
          }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <Card>
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Recent Activity
            </h2>
          </div>
          <div className="p-6">
            {recentActivity.length > 0 ? (
              <div className="space-y-1">
                {recentActivity.map((activity, index) => (
                  <ActivityItem
                    key={index}
                    shop={activity.shop}
                    action={activity.action}
                    time={activity.time}
                    icon={activity.icon}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">📝</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No activity yet
                </h3>
                <p className="text-gray-600">
                  Activity will appear here as shops are created and updated.
                </p>
              </div>
            )}
            <div className="mt-6 text-center">
              <Link href="/admin/shops">
                <Button variant="outline" size="sm">
                  View All Activity
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 gap-4">
              <QuickActionCard
                title="Create New Shop"
                description="Add a new shop to your platform"
                href="/admin/shops/new"
                variant="primary"
                icon="➕"
              />
              <QuickActionCard
                title="View All Shops"
                description="Manage and monitor your shops"
                href="/admin/shops"
                variant="outline"
                icon="🏪"
              />
              <QuickActionCard
                title="Platform Settings"
                description="Configure your platform settings"
                href="/admin/settings"
                variant="outline"
                icon="⚙️"
              />
            </div>
          </div>
        </Card>
      </div>

      {/* Additional Info */}
      <Card>
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Platform Overview
          </h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600">
                {shops.reduce((sum, shop) => sum + shop.productCount, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600">
                {Math.round(totalViews / totalShops).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Avg. Views per Shop</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600">
                {Math.round(shops.reduce((sum, shop) => sum + shop.productCount, 0) / totalShops)}
              </div>
              <div className="text-sm text-gray-600">Avg. Products per Shop</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
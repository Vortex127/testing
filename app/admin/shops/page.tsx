"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { shops, Shop } from "@/data/shops";
import Card from "@/app/components/shared/Card";
import Badge from "@/app/components/shared/Badge";
import Button from "@/app/components/shared/Button";
import Input from "@/app/components/shared/Input";
import Modal from "@/app/components/shared/Modal";
import ActionsDropdown from "@/app/admin/components/ActionsDropdown";

type FilterStatus = "all" | "active" | "inactive";
type SortOption = "recent" | "name" | "status" | "views";

interface ShopsListProps {}

export default function ShopsList({}: ShopsListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");
  const [sortBy, setSortBy] = useState<SortOption>("recent");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [shopToDelete, setShopToDelete] = useState<Shop | null>(null);
  const [isMobileView, setIsMobileView] = useState(false);

  // Check if mobile view
  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const filteredAndSortedShops = useMemo(() => {
    let filtered = shops.filter((shop) => {
      const matchesSearch = shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           shop.slug.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filterStatus === "all" || 
                           (filterStatus === "active" && shop.status === "active") ||
                           (filterStatus === "inactive" && shop.status === "inactive");
      return matchesSearch && matchesStatus;
    });

    // Sort shops
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "status":
          return a.status.localeCompare(b.status);
        case "views":
          return b.viewCount - a.viewCount;
        case "recent":
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return filtered;
  }, [searchQuery, filterStatus, sortBy]);

  const handleDeleteShop = (shop: Shop) => {
    setShopToDelete(shop);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (shopToDelete) {
      // In a real app, this would make an API call
      console.log("Deleting shop:", shopToDelete.name);
      setDeleteModalOpen(false);
      setShopToDelete(null);
    }
  };

  const getStatusBadge = (status: string) => (
    <Badge
      variant="status"
      status={status as "active" | "inactive"}
      className="flex items-center"
    >
      <div className={`w-2 h-2 rounded-full mr-2 ${
        status === "active" ? "bg-emerald-500" : "bg-gray-400"
      }`} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );

  const ShopsTable = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Logo
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Shop Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Slug
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Views
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {filteredAndSortedShops.map((shop) => (
            <tr
              key={shop.slug}
              className="hover:bg-teal-50 transition-colors duration-200"
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-lg">🏪</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">{shop.name}</div>
                <div className="text-sm text-gray-500">{shop.tagline}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500 font-mono">{shop.slug}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {getStatusBadge(shop.status)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">{shop.viewCount.toLocaleString()}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <ActionsDropdown shop={shop} onDelete={handleDeleteShop} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const ShopsCards = () => (
    <div className="space-y-4">
      {filteredAndSortedShops.map((shop) => (
        <Card key={shop.slug} hover>
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-lg">🏪</span>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{shop.name}</h3>
                  <p className="text-sm text-gray-500">{shop.tagline}</p>
                </div>
              </div>
              {getStatusBadge(shop.status)}
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Slug</p>
                <p className="text-sm font-mono text-gray-900">{shop.slug}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Views</p>
                <p className="text-sm font-medium text-gray-900">{shop.viewCount.toLocaleString()}</p>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Link href={`/shop/${shop.slug}`} className="flex-1">
                <Button variant="outline" size="sm" className="w-full">
                  View
                </Button>
              </Link>
              <Link href={`/admin/shops/${shop.slug}/edit`} className="flex-1">
                <Button variant="outline" size="sm" className="w-full">
                  Edit
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDeleteShop(shop)}
                className="text-red-600 border-red-600 hover:bg-red-50"
              >
                Delete
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shops</h1>
          <p className="text-gray-600 mt-2">
            Manage all shops in your platform ({filteredAndSortedShops.length} of {shops.length} shops)
          </p>
        </div>
        <Link href="/admin/shops/new">
          <Button>
            <span className="mr-2">➕</span>
            Add New Shop
          </Button>
        </Link>
      </div>

      {/* Filters and Search */}
      <Card>
        <div className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <Input
                placeholder="Search shops..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            
            {/* Filter */}
            <div className="sm:w-48">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as FilterStatus)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              >
                <option value="all">All Shops</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            
            {/* Sort */}
            <div className="sm:w-48">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              >
                <option value="recent">Most Recent</option>
                <option value="name">Name A-Z</option>
                <option value="status">Status</option>
                <option value="views">Most Views</option>
              </select>
            </div>
          </div>
        </div>
      </Card>

      {/* Shops List */}
      <Card>
        {filteredAndSortedShops.length > 0 ? (
          <div className="p-6">
            {isMobileView ? <ShopsCards /> : <ShopsTable />}
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="text-6xl mb-4">🏪</div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              No shops found
            </h3>
            <p className="text-gray-600 mb-6">
              {searchQuery || filterStatus !== "all"
                ? "Try adjusting your search or filter criteria."
                : "Get started by creating your first shop."}
            </p>
            <Link href="/admin/shops/new">
              <Button>
                <span className="mr-2">➕</span>
                Create Your First Shop
              </Button>
            </Link>
          </div>
        )}
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Shop"
      >
        <div className="p-6">
          <p className="text-gray-900 mb-4">
            Are you sure you want to delete "{shopToDelete?.name}"? This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => setDeleteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="outline"
              onClick={confirmDelete}
              className="text-red-600 border-red-600 hover:bg-red-50"
            >
              Delete Shop
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
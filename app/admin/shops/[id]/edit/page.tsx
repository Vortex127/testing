"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { shops, Shop } from "@/data/shops";
import Card from "@/app/components/shared/Card";
import Input from "@/app/components/shared/Input";
import Button from "@/app/components/shared/Button";
import Badge from "@/app/components/shared/Badge";
import Modal from "@/app/components/shared/Modal";

interface FormData {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  address: string;
  email: string;
  founded: number;
  themeColor: string;
  logo: string | null;
  status: "active" | "inactive";
}

interface FormErrors {
  [key: string]: string;
}

export default function EditShopPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.id as string;
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [shop, setShop] = useState<Shop | null>(null);
  
  const [formData, setFormData] = useState<FormData>({
    name: "",
    slug: "",
    tagline: "",
    description: "",
    phone: "",
    whatsapp: "",
    address: "",
    email: "",
    founded: new Date().getFullYear(),
    themeColor: "#2563EB",
    logo: null,
    status: "active",
  });

  // Load shop data
  useEffect(() => {
    const shopData = shops.find(s => s.slug === slug);
    if (shopData) {
      setShop(shopData);
      setFormData({
        name: shopData.name,
        slug: shopData.slug,
        tagline: shopData.tagline,
        description: shopData.description,
        phone: shopData.phone,
        whatsapp: shopData.whatsapp,
        address: shopData.address,
        email: shopData.email || "",
        founded: shopData.founded,
        themeColor: shopData.themeColor,
        logo: shopData.logo || null,
        status: shopData.status,
      });
      setLogoPreview(shopData.logo || null);
    }
  }, [slug]);

  // Generate slug from name
  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Shop name is required";
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "URL slug is required";
    } else if (formData.slug !== shop?.slug && shops.find(s => s.slug === formData.slug)) {
      newErrors.slug = "This slug is already taken";
    } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      newErrors.slug = "Slug can only contain lowercase letters, numbers, and hyphens";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Shop description is required";
    } else if (formData.description.length > 500) {
      newErrors.description = "Description must be 500 characters or less";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+92[0-9]{10}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Please enter a valid Pakistani phone number (e.g., +923001234567)";
    }

    if (formData.whatsapp && !/^\+92[0-9]{10}$/.test(formData.whatsapp.replace(/\s/g, ""))) {
      newErrors.whatsapp = "Please enter a valid Pakistani phone number";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (formData.founded < 1990 || formData.founded > new Date().getFullYear()) {
      newErrors.founded = `Founded year must be between 1990 and ${new Date().getFullYear()}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Auto-generate slug from name (only if not editing existing shop's name)
    if (field === "name" && typeof value === "string" && shop) {
      const newSlug = generateSlug(value);
      if (newSlug !== shop.slug) {
        setFormData(prev => ({ ...prev, slug: newSlug }));
      }
    }

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  // Handle logo upload
  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, logo: "File size must be less than 2MB" }));
        return;
      }

      if (!file.type.startsWith("image/")) {
        setErrors(prev => ({ ...prev, logo: "Please upload an image file" }));
        return;
      }

      setLogoFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setLogoPreview(e.target?.result as string);
        setFormData(prev => ({ ...prev, logo: e.target?.result as string }));
        setErrors(prev => ({ ...prev, logo: "" }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, you would make an API call here
      console.log("Updating shop:", formData);
      
      // Redirect to shops list with success message
      router.push("/admin/shops?updated=true");
    } catch (error) {
      console.error("Error updating shop:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle delete shop
  const handleDeleteShop = async () => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log("Deleting shop:", shop?.name);
      
      // Redirect to shops list
      router.push("/admin/shops?deleted=true");
    } catch (error) {
      console.error("Error deleting shop:", error);
    } finally {
      setIsSubmitting(false);
      setDeleteModalOpen(false);
    }
  };

  if (!shop) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🏪</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Shop Not Found</h2>
        <p className="text-gray-600 mb-6">
          The shop you're looking for doesn't exist or has been removed.
        </p>
        <Link href="/admin/shops">
          <Button>← Back to Shops</Button>
        </Link>
      </div>
    );
  }

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1989 }, (_, i) => currentYear - i);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link 
            href="/admin/shops" 
            className="text-teal-600 hover:text-teal-700 text-sm font-medium mb-2 inline-flex items-center"
          >
            ← Back to Shops
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Edit Shop</h1>
          <p className="text-gray-600 mt-2">
            Update your shop's information and settings.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="status" status={formData.status}>
            {formData.status === "active" ? "Active" : "Inactive"}
          </Badge>
          <Button
            variant="outline"
            onClick={() => setDeleteModalOpen(true)}
            className="text-red-600 border-red-600 hover:bg-red-50"
          >
            Delete Shop
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Basic Information */}
          <Card>
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Basic Information</h2>
            </div>
            <div className="p-6 space-y-6">
              <Input
                label="Shop Name *"
                placeholder="Enter shop name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                error={errors.name}
                success={!!(formData.name && !errors.name)}
              />
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  URL Slug *
                </label>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500 text-sm">workablehub.com/shop/</span>
                  <Input
                    placeholder="your-shop-slug"
                    value={formData.slug}
                    onChange={(e) => handleInputChange("slug", e.target.value)}
                    error={errors.slug}
                    success={!!(formData.slug && !errors.slug)}
                    className="flex-1"
                  />
                </div>
                <p className="text-xs text-amber-600">
                  ⚠️ Changing the slug will change your shop's URL
                </p>
              </div>
            </div>
          </Card>

          {/* Branding */}
          <Card>
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Branding</h2>
            </div>
            <div className="p-6 space-y-6">
              {/* Logo Upload */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Logo Upload
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-teal-400 transition-colors duration-200">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                    id="logo-upload"
                  />
                  <label htmlFor="logo-upload" className="cursor-pointer">
                    {logoPreview ? (
                      <div className="flex flex-col items-center">
                        <img 
                          src={logoPreview} 
                          alt="Logo preview" 
                          className="w-16 h-16 rounded-full object-cover mb-2"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => document.getElementById('logo-upload')?.click()}
                        >
                          Change Logo
                        </Button>
                      </div>
                    ) : (
                      <>
                        <div className="text-4xl text-gray-400 mb-2">📷</div>
                        <p className="text-gray-600">Drop logo here or click to upload</p>
                        <p className="text-xs text-gray-500 mt-1">JPG, PNG (max 2MB)</p>
                      </>
                    )}
                  </label>
                </div>
                {errors.logo && (
                  <p className="text-sm text-red-600">{errors.logo}</p>
                )}
              </div>

              {/* Theme Color */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Theme Color *
                </label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={formData.themeColor}
                    onChange={(e) => handleInputChange("themeColor", e.target.value)}
                    className="w-12 h-10 border border-gray-200 rounded-lg cursor-pointer"
                  />
                  <Input
                    value={formData.themeColor}
                    onChange={(e) => handleInputChange("themeColor", e.target.value)}
                    placeholder="#2563EB"
                    className="flex-1"
                  />
                  <div 
                    className="w-6 h-6 rounded-full border border-gray-200"
                    style={{ backgroundColor: formData.themeColor }}
                  />
                </div>
                <p className="text-xs text-gray-500">
                  This color will be used throughout your shop
                </p>
              </div>
            </div>
          </Card>

          {/* About */}
          <Card>
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">About</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Shop Description *
                </label>
                <textarea
                  placeholder="Tell customers about your shop..."
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  rows={5}
                  className={`
                    w-full px-4 py-3 rounded-lg border-2 
                    transition-all duration-200 resize-none
                    focus:outline-none focus:ring-0
                    ${
                      errors.description
                        ? "border-red-500 focus:border-red-600"
                        : formData.description && !errors.description
                        ? "border-green-500 focus:border-green-600"
                        : "border-gray-200 focus:border-teal-500"
                    }
                  `}
                  maxLength={500}
                />
                <div className="flex justify-between items-center">
                  <p className="text-xs text-gray-500">
                    Help text: "A brief description of your shop"
                  </p>
                  <p className={`text-xs ${formData.description.length > 450 ? 'text-red-500' : 'text-gray-500'}`}>
                    {500 - formData.description.length} characters remaining
                  </p>
                </div>
                {errors.description && (
                  <p className="text-sm text-red-600">{errors.description}</p>
                )}
              </div>
            </div>
          </Card>

          {/* Contact Information */}
          <Card>
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Contact Information</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                      +92
                    </span>
                    <Input
                      placeholder="3001234567"
                      value={formData.phone.replace("+92", "")}
                      onChange={(e) => handleInputChange("phone", `+92${e.target.value}`)}
                      error={errors.phone}
                      success={!!(formData.phone && !errors.phone)}
                      className="pl-12"
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    Format: +92 XXX XXXXXXX
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    WhatsApp Number (Optional)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                      +92
                    </span>
                    <Input
                      placeholder="3001234567"
                      value={formData.whatsapp.replace("+92", "")}
                      onChange={(e) => handleInputChange("whatsapp", `+92${e.target.value}`)}
                      error={errors.whatsapp}
                      success={!!(formData.whatsapp && !errors.whatsapp)}
                      className="pl-12"
                    />
                  </div>
                </div>
              </div>

              <Input
                label="Address *"
                placeholder="Your shop's physical location"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                error={errors.address}
                success={!!(formData.address && !errors.address)}
              />

              <Input
                label="Email (Optional)"
                placeholder="customer@shop.com"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                error={errors.email}
                success={!!(formData.email && !errors.email)}
              />
            </div>
          </Card>

          {/* Additional Information */}
          <Card>
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Additional Information</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Founded Year (Optional)
                </label>
                <select
                  value={formData.founded}
                  onChange={(e) => handleInputChange("founded", parseInt(e.target.value))}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:ring-0 focus:border-teal-500"
                >
                  <option value="">Select year</option>
                  {years.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
                {errors.founded && (
                  <p className="text-sm text-red-600">{errors.founded}</p>
                )}
              </div>
            </div>
          </Card>

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <Link href="/admin/shops">
              <Button variant="outline">
                Cancel
              </Button>
            </Link>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              loading={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>

        {/* Live Preview */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <Card>
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Preview</h3>
              </div>
              <div className="p-6">
                <div className="text-center space-y-4">
                  {logoPreview ? (
                    <img 
                      src={logoPreview} 
                      alt="Shop logo" 
                      className="w-16 h-16 rounded-full mx-auto object-cover"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto flex items-center justify-center">
                      <span className="text-2xl">🏪</span>
                    </div>
                  )}
                  
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {formData.name || "Shop Name"}
                    </h3>
                    <p className="text-gray-600">
                      {formData.tagline || "Your tagline will appear here"}
                    </p>
                  </div>

                  <div 
                    className="w-full h-2 rounded-full"
                    style={{ backgroundColor: formData.themeColor }}
                  />
                  
                  <p className="text-xs text-gray-500">
                    This is how your shop will appear to visitors
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Shop"
      >
        <div className="p-6">
          <p className="text-gray-900 mb-4">
            Are you sure you want to delete "{shop.name}"? This action cannot be undone and will permanently remove all shop data.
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
              onClick={handleDeleteShop}
              loading={isSubmitting}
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
"use client";

import React from "react";
import Card from "@/app/components/shared/Card";
import Input from "@/app/components/shared/Input";
import Button from "@/app/components/shared/Button";
import Badge from "@/app/components/shared/Badge";

export default function AccountPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Account Settings</h1>
        <p className="text-gray-600 mt-2">
          Manage your profile information and account preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Profile Information</h2>
            </div>
            <div className="p-6 space-y-6">
              {/* Avatar */}
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">A</span>
                  </div>
                  <button className="absolute bottom-0 right-0 w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </button>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Admin User</h3>
                  <p className="text-gray-600">admin@workablehub.com</p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Change Photo
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="First Name"
                  placeholder="Enter your first name"
                  defaultValue="Admin"
                />
                <Input
                  label="Last Name"
                  placeholder="Enter your last name"
                  defaultValue="User"
                />
              </div>

              <Input
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                defaultValue="admin@workablehub.com"
              />

              <Input
                label="Phone Number"
                type="tel"
                placeholder="Enter your phone number"
                defaultValue="+92 300 1234567"
              />
            </div>
          </Card>

          {/* Password Change */}
          <Card>
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Change Password</h2>
            </div>
            <div className="p-6 space-y-6">
              <Input
                label="Current Password"
                type="password"
                placeholder="Enter your current password"
              />
              
              <Input
                label="New Password"
                type="password"
                placeholder="Enter your new password"
              />
              
              <Input
                label="Confirm New Password"
                type="password"
                placeholder="Confirm your new password"
              />

              <Button>Update Password</Button>
            </div>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </div>

        {/* Account Status */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            <Card>
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Account Status</h3>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Status</span>
                  <Badge variant="status" status="active">
                    Active
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Email Verified</span>
                  <Badge variant="status" status="active">
                    ✓ Verified
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Two-Factor Auth</span>
                  <Badge variant="status" status="inactive">
                    Disabled
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Member Since</span>
                  <span className="text-sm font-medium text-gray-900">Jan 2024</span>
                </div>
              </div>
            </Card>

            <Card>
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Quick Stats</h3>
              </div>
              <div className="p-6 space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">8</div>
                  <div className="text-sm text-gray-600">Shops Managed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">1,234</div>
                  <div className="text-sm text-gray-600">Total Views</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">24</div>
                  <div className="text-sm text-gray-600">Products Listed</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
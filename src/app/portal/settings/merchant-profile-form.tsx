"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Save, Building } from "lucide-react";
import { toast } from "sonner";

interface MerchantProfile {
  businessName: string;
  businessType: string;
  description: string;
  website: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  taxId: string;
  contactEmail: string;
  contactPhone: string;
}

export function MerchantProfileForm() {
  const [isLoading, setIsLoading] = useState(false);

  // Mock merchant data - replace with real data from your backend
  const [profile, setProfile] = useState<MerchantProfile>({
    businessName: "Acme Corporation",
    businessType: "retail",
    description:
      "A leading provider of innovative solutions for modern businesses.",
    website: "https://acme-corp.com",
    address: "123 Business Ave",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    country: "United States",
    taxId: "12-3456789",
    contactEmail: "contact@acme-corp.com",
    contactPhone: "+1 (555) 987-6543",
  });

  const handleInputChange = (field: keyof MerchantProfile, value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulate API call - replace with actual API endpoint
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast.success("Merchant profile updated", {
        description: "Your merchant profile has been successfully updated.",
      });
    } catch (_) {
      toast.error("Update failed", {
        description: "Failed to update merchant profile. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Building className="h-6 w-6 text-primary" />
        <div>
          <h3 className="text-lg font-medium">Business Information</h3>
          <p className="text-sm text-muted-foreground">
            Update your business details and contact information
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="businessName">Business Name</Label>
          <Input
            id="businessName"
            value={profile.businessName}
            onChange={(e) => handleInputChange("businessName", e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="businessType">Business Type</Label>
          <Select
            value={profile.businessType}
            onValueChange={(value) => handleInputChange("businessType", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select business type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="retail">Retail</SelectItem>
              <SelectItem value="wholesale">Wholesale</SelectItem>
              <SelectItem value="service">Service</SelectItem>
              <SelectItem value="manufacturing">Manufacturing</SelectItem>
              <SelectItem value="technology">Technology</SelectItem>
              <SelectItem value="consulting">Consulting</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Business Description</Label>
        <Textarea
          id="description"
          value={profile.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
          placeholder="Describe your business..."
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="website">Website</Label>
        <Input
          id="website"
          type="url"
          value={profile.website}
          onChange={(e) => handleInputChange("website", e.target.value)}
          placeholder="https://your-website.com"
        />
      </div>

      <div className="space-y-4">
        <h4 className="text-md font-medium">Business Address</h4>

        <div className="space-y-2">
          <Label htmlFor="address">Street Address</Label>
          <Input
            id="address"
            value={profile.address}
            onChange={(e) => handleInputChange("address", e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              value={profile.city}
              onChange={(e) => handleInputChange("city", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="state">State/Province</Label>
            <Input
              id="state"
              value={profile.state}
              onChange={(e) => handleInputChange("state", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="zipCode">ZIP/Postal Code</Label>
            <Input
              id="zipCode"
              value={profile.zipCode}
              onChange={(e) => handleInputChange("zipCode", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">Country</Label>
          <Input
            id="country"
            value={profile.country}
            onChange={(e) => handleInputChange("country", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-md font-medium">Contact & Tax Information</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="contactEmail">Contact Email</Label>
            <Input
              id="contactEmail"
              type="email"
              value={profile.contactEmail}
              onChange={(e) =>
                handleInputChange("contactEmail", e.target.value)
              }
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contactPhone">Contact Phone</Label>
            <Input
              id="contactPhone"
              type="tel"
              value={profile.contactPhone}
              onChange={(e) =>
                handleInputChange("contactPhone", e.target.value)
              }
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="taxId">Tax ID / EIN</Label>
          <Input
            id="taxId"
            value={profile.taxId}
            onChange={(e) => handleInputChange("taxId", e.target.value)}
            placeholder="12-3456789"
          />
        </div>
      </div>

      <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
        <Save className="h-4 w-4 mr-2" />
        {isLoading ? "Saving..." : "Save Changes"}
      </Button>
    </form>
  );
}

"use client";

import { useState } from "react";
import { Client, ClientFormData, ClientType } from "@/lib/types";

type ClientFormProps = {
  clientType: ClientType;
  initialData?: Client;
  onSubmit: (data: ClientFormData) => void;
  isLoading?: boolean;
};

const COUNTRIES = [
  "United Kingdom",
  "Ireland",
  "United States",
  "Australia",
  "France",
  "Germany",
  "Japan",
  "Hong Kong",
  "Saudi Arabia",
  "United Arab Emirates",
  "Puerto Rico",
  "Other",
];

export function ClientForm({
  clientType,
  initialData,
  onSubmit,
  isLoading = false,
}: ClientFormProps) {
  const [formData, setFormData] = useState<ClientFormData>(
    initialData || {
      type: clientType,
      name: "",
      display_name: "",
      instagram: "",
      racing_post_url: "",
      country: "",
      notes: "",
      status: "active",
    }
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="editorial-eyebrow">
            Full name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="e.g. William Buick"
            className="rounded-sm border border-bone/10 bg-bone/5 px-4 py-3 text-bone placeholder-editorial/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 transition"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="display_name" className="editorial-eyebrow">
            Display name *
          </label>
          <input
            id="display_name"
            name="display_name"
            type="text"
            value={formData.display_name}
            onChange={handleChange}
            required
            placeholder="How they appear in racecards"
            className="rounded-sm border border-bone/10 bg-bone/5 px-4 py-3 text-bone placeholder-editorial/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 transition"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="instagram" className="editorial-eyebrow">
            Instagram (optional)
          </label>
          <input
            id="instagram"
            name="instagram"
            type="text"
            value={formData.instagram || ""}
            onChange={handleChange}
            placeholder="@username — reference only"
            className="rounded-sm border border-bone/10 bg-bone/5 px-4 py-3 text-bone placeholder-editorial/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 transition"
          />
          <p className="text-xs text-editorial">
            Stored as public profile reference only. Never auto-scraped.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="racing_post_url" className="editorial-eyebrow">
            Racing Post URL (optional)
          </label>
          <input
            id="racing_post_url"
            name="racing_post_url"
            type="url"
            value={formData.racing_post_url || ""}
            onChange={handleChange}
            placeholder="https://www.racingpost.com/..."
            className="rounded-sm border border-bone/10 bg-bone/5 px-4 py-3 text-bone placeholder-editorial/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 transition"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="country" className="editorial-eyebrow">
            Country (optional)
          </label>
          <select
            id="country"
            name="country"
            value={formData.country || ""}
            onChange={handleChange}
            className="rounded-sm border border-bone/10 bg-bone/5 px-4 py-3 text-bone focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 transition"
          >
            <option value="">Select country...</option>
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="status" className="editorial-eyebrow">
            Status *
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="rounded-sm border border-bone/10 bg-bone/5 px-4 py-3 text-bone focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 transition"
          >
            <option value="active">Active</option>
            <option value="paused">Paused</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="notes" className="editorial-eyebrow">
          Notes (optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes || ""}
          onChange={handleChange}
          placeholder="e.g. Use professional name only. Do not confuse with another jockey with similar surname."
          rows={4}
          className="rounded-sm border border-bone/10 bg-bone/5 px-4 py-3 text-bone placeholder-editorial/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 transition font-light"
        />
        <p className="text-xs text-editorial">
          Identity details to avoid confusion. Important for disambiguation.
        </p>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-sm border border-gold bg-gold/10 px-6 py-3 text-sm font-light text-gold hover:bg-gold/20 hover:text-bone disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        {isLoading ? "Saving..." : initialData ? "Update client" : "Add client"}
      </button>
    </form>
  );
}

"use client";

import { useState } from "react";
import { FiArrowRight, FiCheckCircle, FiAlertCircle } from "react-icons/fi";

export default function PartnershipEnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    country: "",
    businessType: "Digital Marketing Agency",
    currentServices: "",
    projectRequirements: "",
    monthlyVolume: "1-2 projects/month",
    engagementModel: "Project-Based Partnership",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          service: `White-Label Partnership (${form.engagementModel})`,
          budget: form.monthlyVolume,
          source: "white-label-partnership",
          message: [
            `Website: ${form.website || "N/A"}`,
            `Country: ${form.country}`,
            `Business Type: ${form.businessType}`,
            `Current Services: ${form.currentServices}`,
            `Expected Requirements: ${form.projectRequirements}`,
            `Engagement Model: ${form.engagementModel}`,
            `Notes: ${form.message || "None"}`,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to submit partnership enquiry.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="p-8 rounded-2xl bg-[#EAF0FF] border border-devflow-blue-200 text-center space-y-3">
        <FiCheckCircle className="w-10 h-10 text-devflow-blue mx-auto" />
        <h3 className="font-display text-2xl font-bold text-slate-900">
          Partnership Enquiry Received
        </h3>
        <p className="text-sm text-slate-700 max-w-md mx-auto">
          Thank you. Our partnership team in Ahmedabad will review your agency
          profile and reply within 1 business day to schedule a discovery call.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-8 rounded-2xl bg-white border border-[#EAE5DE] shadow-sm space-y-5"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-devflow-blue focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Business Email *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@agency.com"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-devflow-blue focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Company / Agency Name *
          </label>
          <input
            type="text"
            required
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Agency or consultancy name"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-devflow-blue focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Website URL
          </label>
          <input
            type="url"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            placeholder="https://youragency.com"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-devflow-blue focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Country *
          </label>
          <input
            type="text"
            required
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            placeholder="India, US, UK, UAE, Australia..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-devflow-blue focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Business Type *
          </label>
          <select
            value={form.businessType}
            onChange={(e) => setForm({ ...form, businessType: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:border-devflow-blue focus:outline-none"
          >
            <option>Digital Marketing Agency</option>
            <option>Web Design Studio</option>
            <option>SEO Agency</option>
            <option>IT Consultancy</option>
            <option>Branding &amp; Creative Agency</option>
            <option>Independent Consultant</option>
            <option>International Technology Partner</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Estimated Monthly Project Volume
          </label>
          <select
            value={form.monthlyVolume}
            onChange={(e) => setForm({ ...form, monthlyVolume: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:border-devflow-blue focus:outline-none"
          >
            <option>1-2 projects/month</option>
            <option>3-5 projects/month</option>
            <option>5+ projects/month</option>
            <option>Ongoing dedicated capacity</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Preferred Engagement Model
          </label>
          <select
            value={form.engagementModel}
            onChange={(e) => setForm({ ...form, engagementModel: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:border-devflow-blue focus:outline-none"
          >
            <option>Project-Based Partnership</option>
            <option>Recurring Development Partnership</option>
            <option>Dedicated Development Capacity</option>
            <option>Strategic Business Development Partnership</option>
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Current Services Offered
          </label>
          <input
            type="text"
            value={form.currentServices}
            onChange={(e) => setForm({ ...form, currentServices: e.target.value })}
            placeholder="e.g., SEO, Branding, UI/UX, Paid Ads"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-devflow-blue focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Expected Project Requirements *
          </label>
          <input
            type="text"
            required
            value={form.projectRequirements}
            onChange={(e) =>
              setForm({ ...form, projectRequirements: e.target.value })
            }
            placeholder="e.g., Next.js websites, custom SaaS, technical SEO"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-devflow-blue focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
          Additional Information
        </label>
        <textarea
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your upcoming client pipeline or preferred workflow..."
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-devflow-blue focus:outline-none"
        />
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
          <FiAlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-devflow-blue text-white px-7 py-3.5 text-sm font-semibold hover:bg-devflow-blue-700 transition-colors disabled:opacity-60"
      >
        {status === "submitting" ? "Submitting..." : "Apply for Partnership"}
        <FiArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}

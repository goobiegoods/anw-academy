"use client";

import { useState } from "react";
import Avatar from "@/components/shared/Avatar";
import StatusBadge from "@/components/shared/StatusBadge";

export default function DirectoryProfileForm({
  initial,
  directoryStatus,
  verifiedGraduate,
}: {
  initial: {
    displayName: string;
    bio: string;
    location: string;
    specialties: string;
    languages: string;
    bookingUrl: string;
    virtualAvailable: boolean;
    inPersonAvailable: boolean;
  };
  directoryStatus: string;
  verifiedGraduate: boolean;
}) {
  const [form, setForm] = useState(initial);
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="font-display text-3xl font-medium text-ink">
          Directory Profile
        </h1>
        <p className="text-sepia mt-1">
          Manage your public practitioner listing
        </p>
      </div>

      <div className="bg-parchment-paper border border-parchment-rule p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="text-sm font-medium text-sepia">
            Directory Status:
          </div>
          <StatusBadge status={saved ? "pending" : directoryStatus} tone="paper" />
          {verifiedGraduate && (
            <span className="text-sm">Verified ANW Graduate</span>
          )}
        </div>

        <div className="bg-parchment-aged p-4 mb-6">
          <p className="text-xs font-semibold text-sepia mb-2">
            Profile Preview
          </p>
          <div className="flex items-center gap-3">
            <Avatar name={form.displayName} size="md" />
            <div>
              <p className="font-semibold text-sm text-ink">
                {form.displayName}
              </p>
              <p className="text-xs text-copper-deep">
                Natural Wellness Practitioner
              </p>
              <p className="text-xs text-sepia">{form.location}</p>
            </div>
          </div>
        </div>

        <form
          className="space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            setPending(true);
            setMessage("");
            setSaved(false);
            try {
              const res = await fetch("/api/practitioner/profile", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
              });
              const data = await res.json();
              if (!res.ok) throw new Error(data.error);
              setSaved(true);
              setMessage("Saved. Your listing is pending directory review.");
            } catch (error) {
              setMessage(
                error instanceof Error ? error.message : "Could not save.",
              );
            } finally {
              setPending(false);
            }
          }}
        >
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Display Name
            </label>
            <input
              value={form.displayName}
              onChange={(e) =>
                setForm({ ...form, displayName: e.target.value })
              }
              className="w-full border border-parchment-rule px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-copper-deep"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Bio
            </label>
            <textarea
              rows={4}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full border border-parchment-rule px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-copper-deep resize-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Location
              </label>
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full border border-parchment-rule px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-copper-deep"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">
                Languages
              </label>
              <input
                value={form.languages}
                onChange={(e) =>
                  setForm({ ...form, languages: e.target.value })
                }
                className="w-full border border-parchment-rule px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-copper-deep"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Specialties (comma-separated)
            </label>
            <input
              value={form.specialties}
              onChange={(e) =>
                setForm({ ...form, specialties: e.target.value })
              }
              className="w-full border border-parchment-rule px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-copper-deep"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">
              Booking URL (optional)
            </label>
            <input
              type="url"
              value={form.bookingUrl}
              onChange={(e) => setForm({ ...form, bookingUrl: e.target.value })}
              placeholder="https://calendly.com/yourname"
              className="w-full border border-parchment-rule px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-copper-deep"
            />
          </div>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={form.virtualAvailable}
                onChange={(e) =>
                  setForm({ ...form, virtualAvailable: e.target.checked })
                }
              />
              Virtual available
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={form.inPersonAvailable}
                onChange={(e) =>
                  setForm({ ...form, inPersonAvailable: e.target.checked })
                }
              />
              In-person available
            </label>
          </div>
          <div className="flex items-center gap-3">
            <button
              disabled={pending}
              type="submit"
              className="bg-ink text-white font-semibold px-6 py-2.5 hover:bg-ink transition-colors"
            >
              Save Profile
            </button>
            {saved && (
              <span className="text-sm text-copper-deep font-medium">
                ✓ Saved!
              </span>
            )}
          </div>
          <p role="status" className="text-sm">
            {message}
          </p>
        </form>
      </div>
    </div>
  );
}

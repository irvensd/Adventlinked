"use client";

import { useAuth } from "@/contexts/AuthContext";
import { mockProfiles } from "@/data/mock-profiles";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

export default function EditProfilePage() {
  const { user } = useAuth();
  const profile = user ? mockProfiles.find((p) => p.id === user.id) : null;

  if (!profile) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--foreground)] tracking-tight">
          Edit profile
        </h1>
        <p className="text-[15px] text-[var(--muted)] mt-1">
          What others see on your profile
        </p>
      </div>

      <div className="rounded-2xl bg-[var(--card)] p-6 border border-[var(--border)]/80 [box-shadow:var(--shadow-sm)]">
        <h2 className="text-[13px] font-semibold text-[var(--muted)] uppercase tracking-wider mb-5">
          Profile
        </h2>
        <div className="space-y-5">
          <div>
            <label className="block text-[14px] font-medium mb-2">Headline</label>
            <Input defaultValue={profile.headline} placeholder="Role · Organization (or focus area)" />
          </div>
          <div>
            <label className="block text-[14px] font-medium mb-2">Location</label>
            <Input defaultValue={profile.location} placeholder="City, state / region" />
          </div>
          <div>
            <label className="block text-[14px] font-medium mb-2">About</label>
            <Textarea
              defaultValue={profile.about}
              placeholder="A few sentences on what you do and what you care about professionally."
              rows={4}
            />
          </div>
          <Button>Save</Button>
        </div>
      </div>
    </div>
  );
}

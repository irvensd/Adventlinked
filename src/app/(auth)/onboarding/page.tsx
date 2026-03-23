"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const steps = [
  {
    title: "What do you do?",
    subtitle: "Helps others understand how to connect with you.",
    fields: [
      { key: "profession", label: "Title or role", placeholder: "e.g. Director of Nursing Operations" },
      { key: "organization", label: "Organization", placeholder: "e.g. Adventist Health (optional)" },
    ],
  },
  {
    title: "Where are you based?",
    subtitle: "Used for regional discovery—exact address not required.",
    fields: [
      { key: "location", label: "City / region", placeholder: "e.g. Loma Linda, CA" },
    ],
  },
  {
    title: "Church & ministry",
    subtitle: "Optional. Add what you’re comfortable sharing publicly.",
    fields: [
      { key: "church", label: "Congregation or ministry", placeholder: "e.g. Loma Linda University Church" },
      { key: "ministryRole", label: "Your involvement", placeholder: "e.g. Health ministry team" },
    ],
  },
  {
    title: "Skills & interests",
    subtitle: "Comma-separated is fine—think search terms, not a résumé.",
    fields: [
      { key: "skills", label: "Skills", placeholder: "e.g. Operations, Quality, Team leadership" },
      { key: "interests", label: "Interests", placeholder: "e.g. Mentorship, rural health, design" },
    ],
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Record<string, string>>({});
  const { completeOnboarding } = useAuth();
  const router = useRouter();

  const currentStep = steps[step];
  const isLastStep = step === steps.length - 1;

  function updateField(key: string, value: string) {
    setData((d) => ({ ...d, [key]: value }));
  }

  async function handleNext() {
    if (isLastStep) {
      completeOnboarding();
      router.push("/feed");
    } else {
      setStep((s) => s + 1);
    }
  }

  function handleBack() {
    if (step > 0) setStep((s) => s - 1);
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="mb-10">
        <div className="flex gap-1 mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-0.5 flex-1 rounded-full transition-colors duration-200 ${
                i <= step ? "bg-[var(--primary)]" : "bg-[var(--border)]"
              }`}
            />
          ))}
        </div>
        <h1 className="text-2xl font-semibold text-[var(--foreground)] tracking-tight">
          {currentStep.title}
        </h1>
        <p className="mt-2 text-[15px] text-[var(--muted)] leading-relaxed">
          {currentStep.subtitle}
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleNext();
        }}
        className="space-y-6"
      >
        {currentStep.fields.map(({ key, label, placeholder }) => (
          <div key={key}>
            <label className="block text-[14px] font-medium text-[var(--foreground)] mb-2">
              {label}
            </label>
            <Input
              placeholder={placeholder}
              value={data[key] ?? ""}
              onChange={(e) => updateField(key, e.target.value)}
              autoFocus
            />
          </div>
        ))}

        <div className="flex gap-3 pt-2">
          {step > 0 && (
            <Button type="button" variant="ghost" onClick={handleBack} className="text-[var(--muted)]">
              Back
            </Button>
          )}
          <Button type="submit" className="flex-1">
            {isLastStep ? "Finish" : "Continue"}
          </Button>
        </div>
      </form>

      <button
        type="button"
        onClick={() => {
          completeOnboarding();
          router.push("/feed");
        }}
        className="mt-8 text-[14px] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
      >
        Skip for now
      </button>
    </div>
  );
}

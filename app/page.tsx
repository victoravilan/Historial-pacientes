"use client";

import Image from "next/image";
import { LanguageProvider } from "@/lib/language-context";
import { useLanguage } from "@/lib/language-context";
import { LanguageSelector } from "@/components/language-selector";
import { PatientForm } from "@/components/patient-form";
import { MassageInstructions } from "@/components/massage-instructions";
import { PatientsList } from "@/components/patients-list";
import { InstallPrompt } from "@/components/install-prompt";

function PageContent() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-gradient-to-r from-primary/95 via-primary/90 to-primary/95 backdrop-blur-lg shadow-lg">
        <div className="mx-auto max-w-2xl px-4 py-4">
          <div className="flex flex-col gap-4">
            {/* Logo and Title Row */}
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl border-2 border-secondary/50 shadow-xl flex-shrink-0 bg-gradient-to-br from-secondary/20 to-secondary/5 p-0.5">
                <div className="relative h-full w-full overflow-hidden rounded-xl">
                  <Image
                    src="/logo-anand.png"
                    alt="Masaje Ayurveda Yoga Logo"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-xl font-bold text-primary-foreground leading-tight tracking-tight">
                  Masaje Ayurveda Yoga
                </h1>
                <p className="text-sm text-primary-foreground/80 font-medium">Anand (Victor Avilan)</p>
              </div>
            </div>
            {/* Actions Row */}
            <div className="flex items-center justify-between gap-2">
              <PatientsList />
              <LanguageSelector />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-2xl px-4 py-8">
        <div className="space-y-8">
          {/* Instructions Card */}
          <MassageInstructions />

          {/* Patient Form */}
          <PatientForm />
        </div>
      </main>

      {/* Install Prompt */}
      <InstallPrompt />

      {/* Footer */}
      <footer className="mt-12 border-t border-border/50 bg-gradient-to-r from-primary/5 via-secondary/10 to-primary/5">
        <div className="mx-auto max-w-2xl px-4 py-8 text-center">
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-secondary/50" />
            <span className="text-secondary font-semibold text-lg">A.Y.M.</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-secondary/50" />
          </div>
          <p className="text-base font-semibold text-foreground">
            Masaje Ayurveda Yoga
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Anand (Victor Avilan)
          </p>
          <p className="text-sm font-medium text-secondary mt-2">
            +34 661 882 732
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <PageContent />
    </LanguageProvider>
  );
}

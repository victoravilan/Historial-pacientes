"use client";

import { useLanguage } from "@/lib/language-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info } from "lucide-react";

export function MassageInstructions() {
  const { t } = useLanguage();

  return (
    <Card className="overflow-hidden border-0 shadow-lg bg-gradient-to-br from-secondary/20 via-secondary/10 to-transparent">
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 to-transparent pointer-events-none" />
      <CardHeader className="pb-3 relative">
        <CardTitle className="text-lg flex items-center gap-3 text-foreground">
          <div className="p-2 rounded-xl bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground shadow-md">
            <Info className="h-5 w-5" />
          </div>
          {t("instructions")}
        </CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {t("instructionsText")}
        </p>
      </CardContent>
    </Card>
  );
}

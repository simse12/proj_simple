"use client";

import { Languages } from "lucide-react";
import { useLanguage, type Language } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <div className="flex items-center gap-1 border border-border p-1 rounded-lg">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleLanguageChange("en")}
        className={cn("px-3 py-1 h-auto text-xs", language === 'en' ? 'bg-muted text-foreground' : 'text-muted-foreground')}
      >
        EN
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleLanguageChange("it")}
        className={cn("px-3 py-1 h-auto text-xs", language === 'it' ? 'bg-muted text-foreground' : 'text-muted-foreground')}
      >
        IT
      </Button>
    </div>
  );
}

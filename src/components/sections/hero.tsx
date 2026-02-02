"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import data from "@/data/portfolio_data.json";

export default function Hero() {
  const { t } = useLanguage();
  const { personalInfo } = data;

  return (
    <section id="home" className="relative">
        <Container className="py-32 sm:py-48 text-center">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
                {t(personalInfo.title)}
            </h1>
            <p className="mt-6 text-lg max-w-2xl mx-auto text-muted-foreground sm:text-xl">
                {t(personalInfo.bio)}
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button asChild size="lg">
                    <Link href="#portfolio">{t({ en: "View My Work", it: "Guarda I Miei Lavori" })}</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                    <Link href="#contact">{t({ en: "Get In Touch", it: "Contattami" })}</Link>
                </Button>
            </div>
        </Container>
    </section>
  );
}

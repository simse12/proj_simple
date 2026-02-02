"use client";

import { Container } from "@/components/ui/container";
import { useLanguage } from "@/hooks/use-language";
import data from "@/data/portfolio_data.json";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Award } from "lucide-react";

export default function Certifications() {
  const { t } = useLanguage();
  const { certifications } = data;

  return (
    <section id="certifications" className="bg-muted/30">
      <Container>
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            {t(certifications.title)}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            {t(certifications.description)}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.items.map((cert, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-6">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <CardHeader className="p-0">
                <CardTitle className="font-headline text-xl">{t(cert.title)}</CardTitle>
                <CardDescription className="mt-2">
                  {t(cert.issuer)} - {cert.date}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

"use client";

import { Container } from "@/components/ui/container";
import data from "@/data/portfolio_data.json";
import { useLanguage } from "@/hooks/use-language";
import { TimelineItem } from "@/components/timeline-item";

export default function Experience() {
  const { t } = useLanguage();
  const { experience } = data;

  return (
    <section id="experience">
      <Container>
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            {t(experience.title)}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            {t(experience.description)}
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border" aria-hidden="true" />
          <div className="space-y-12">
            {experience.items.map((item, index) => (
              <TimelineItem
                key={index}
                item={item}
                isLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

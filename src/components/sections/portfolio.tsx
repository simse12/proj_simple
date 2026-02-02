"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { useLanguage } from "@/hooks/use-language";
import data from "@/data/portfolio_data.json";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";

const imageMap = PlaceHolderImages.reduce((acc, img) => {
  acc[img.id] = img;
  return acc;
}, {} as Record<string, ImagePlaceholder>);

export default function Portfolio() {
  const { t } = useLanguage();
  const { portfolio } = data;
  const allCategories = [
    { en: "All", it: "Tutti" },
    ...portfolio.categories.map(c => c.name)
  ];

  const [activeFilter, setActiveFilter] = useState(t(allCategories[0]));
  
  const getCategoryTranslation = (categoryName: string, lang: 'en' | 'it') => {
    if (categoryName === 'All' || categoryName === 'Tutti') return lang === 'en' ? 'All' : 'Tutti';
    const category = portfolio.categories.find(c => c.name.en === categoryName || c.name.it === categoryName);
    return category ? category.name[lang] : categoryName;
  };

  const currentLang = useLanguage().language;
  const translatedActiveFilter = getCategoryTranslation(activeFilter, currentLang);
  
  const filteredProjects = portfolio.items.filter((project) => {
    const translatedCategory = getCategoryTranslation(project.category, currentLang);
    return translatedActiveFilter === getCategoryTranslation('All', currentLang) || translatedCategory === translatedActiveFilter;
  });

  return (
    <section id="portfolio" className="bg-muted/30">
      <Container>
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            {t(portfolio.title)}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            {t(portfolio.description)}
          </p>
        </div>

        <div className="mt-12 flex justify-center flex-wrap gap-2">
          {allCategories.map((category, index) => {
            const translatedCategoryName = t(category);
            return (
            <Button
              key={index}
              variant={translatedActiveFilter === translatedCategoryName ? "default" : "outline"}
              onClick={() => setActiveFilter(translatedCategoryName)}
            >
              {translatedCategoryName}
            </Button>
          )})}
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              imagePlaceholder={imageMap[project.image]}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

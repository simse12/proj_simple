"use client";

import { Container } from "@/components/ui/container";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/hooks/use-language";
import data from "@/data/portfolio_data.json";
import { Card, CardContent } from "@/components/ui/card";
import { Code2 } from "lucide-react";

export default function TechStack() {
  const { t } = useLanguage();
  const { techStack } = data;

  return (
    <section id="skills">
      <Container>
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            {t(techStack.title)}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            {t(techStack.description)}
          </p>
        </div>

        <div className="mt-16">
          <Tabs defaultValue={t(techStack.categories[0].name)} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
              {techStack.categories.map((category, index) => (
                <TabsTrigger key={index} value={t(category.name)} className="py-2.5">
                  {t(category.name)}
                </TabsTrigger>
              ))}
            </TabsList>
            {techStack.categories.map((category, index) => (
              <TabsContent key={index} value={t(category.name)}>
                <Card className="mt-4">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                      {category.technologies.map((tech) => (
                        <div key={tech} className="flex flex-col items-center gap-2 text-center">
                          <div className="p-3 bg-primary/10 rounded-full">
                            <Code2 className="w-6 h-6 text-primary" />
                          </div>
                          <span className="text-sm font-medium">{tech}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </Container>
    </section>
  );
}

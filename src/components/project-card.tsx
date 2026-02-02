"use client";

import { useState } from "react";
import Image from "next/image";
import type { ImagePlaceholder } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { GameDemoDialog } from "./game-demo-dialog";

type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
  description: {
    en: string;
    it: string;
  };
  technologies: string[];
  demoUrl?: string | null;
};

type ProjectCardProps = {
  project: Project;
  imagePlaceholder: ImagePlaceholder;
};

export function ProjectCard({ project, imagePlaceholder }: ProjectCardProps) {
  const { t } = useLanguage();
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <>
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:border-primary">
        <CardHeader>
          <div className="aspect-video relative overflow-hidden rounded-lg mb-4">
            <Image
              src={imagePlaceholder.imageUrl}
              alt={t(project.description)}
              data-ai-hint={imagePlaceholder.imageHint}
              fill
              className="object-cover"
            />
          </div>
          <CardTitle className="font-headline text-2xl">{project.title}</CardTitle>
          <CardDescription>{t(project.description)}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="secondary">{tech}</Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          {project.demoUrl && (
            <Button onClick={() => setIsDemoOpen(true)}>
              <PlayCircle className="mr-2 h-4 w-4" />
              {t({ en: "Play Demo", it: "Gioca Demo" })}
            </Button>
          )}
        </CardFooter>
      </Card>
      {project.demoUrl && (
        <GameDemoDialog
          open={isDemoOpen}
          onOpenChange={setIsDemoOpen}
          title={project.title}
          demoUrl={project.demoUrl}
        />
      )}
    </>
  );
}

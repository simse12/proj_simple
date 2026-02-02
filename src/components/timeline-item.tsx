"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/card";
import { Briefcase } from "lucide-react";

type ExperienceItem = {
  date: string;
  role: { en: string; it: string };
  company: string;
  description: { en: string; it: string };
};

type TimelineItemProps = {
  item: ExperienceItem;
  isLeft: boolean;
};

export function TimelineItem({ item, isLeft }: TimelineItemProps) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "relative w-full md:w-1/2 flex",
        isLeft ? "md:ml-0" : "md:ml-1/2"
      )}
    >
      <div
        className={cn(
          "absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full",
          isLeft ? "left-1/2 -translate-x-1/2 md:right-0 md:left-auto md:translate-x-1/2" : "left-1/2 -translate-x-1/2 md:left-0 md:-translate-x-1/2"
        )}
      />
      <div
        className={cn(
          "w-full md:max-w-md transition-all duration-700 ease-out",
          isLeft ? "md:pr-8" : "md:pl-8",
          inView ? "opacity-100 translate-x-0" : "opacity-0",
          inView && isLeft ? "translate-x-0" : !inView && isLeft ? "-translate-x-8" : "translate-x-0",
          inView && !isLeft ? "translate-x-0" : !inView && !isLeft ? "translate-x-8" : "translate-x-0"
        )}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
                <Briefcase className="w-6 h-6 text-primary"/>
                <div>
                    <CardDescription>{item.date}</CardDescription>
                    <CardTitle className="font-headline text-xl mt-1">{t(item.role)}</CardTitle>
                    <p className="text-sm text-muted-foreground">{item.company}</p>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{t(item.description)}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

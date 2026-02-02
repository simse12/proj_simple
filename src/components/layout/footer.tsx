import data from "@/data/portfolio_data.json";
import { Container } from "@/components/ui/container";
import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "../ui/button";

const iconMap = {
  github: <Github />,
  linkedin: <Linkedin />,
  email: <Mail />,
};

export default function Footer() {
  const { contact, name } = data;
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t border-border/50">
      <Container className="py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {currentYear} {name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {Object.entries(contact.socials).map(([key, value]) => (
              <Button key={key} variant="ghost" size="icon" asChild>
                <a href={value.url} target="_blank" rel="noopener noreferrer" aria-label={value.label}>
                  {iconMap[key as keyof typeof iconMap]}
                </a>
              </Button>
            ))}
            <Button variant="ghost" size="icon" asChild>
                <a href={`mailto:${contact.email}`} aria-label="Email">
                  {iconMap.email}
                </a>
            </Button>
          </div>
        </div>
      </Container>
    </footer>
  );
}

import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <main>
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-primary/20 bg-surface/50">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground font-mono text-sm">
            © 2025 Sanjay. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

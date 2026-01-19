import { Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-missao023.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent via-background to-brand-blue-light" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8 animate-fade-in">
            <img
              src={logo}
              alt="Missão 023"
              className="w-40 h-40 md:w-56 md:h-56 object-contain animate-float"
            />
          </div>

          {/* Slogan */}
          <p className="text-primary font-semibold text-lg md:text-xl mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            O amor de Cristo em ação
          </p>

          {/* Main heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Levando <span className="text-primary">esperança</span> e{" "}
            <span className="text-secondary">amor</span> para quem mais precisa
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl animate-fade-in" style={{ animationDelay: "0.3s" }}>
            Somos uma missão que manifesta o amor de Cristo de forma prática, 
            levando alimento, palavra, amor e esperança para vidas em situação de vulnerabilidade.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <Button asChild size="lg" className="rounded-full px-8 text-lg gap-2">
              <a href="#doar">
                <Heart className="w-5 h-5" />
                Quero Ajudar
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 text-lg gap-2 border-2">
              <a href="#voluntario">
                <Users className="w-5 h-5" />
                Seja Voluntário
              </a>
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-2.5 bg-muted-foreground/50 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

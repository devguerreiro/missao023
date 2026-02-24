import { Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with gradient and pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent via-background to-brand-blue-light" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-secondary/5" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-6 md:mb-8 animate-fade-in">
            <img
              src="/logo.png"
              alt="Missão 023"
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 rounded-full object-cover shadow-lg animate-float ring-4 ring-primary/50"
            />
          </div>

          {/* Slogan */}
          <p
            className="text-primary font-semibold text-lg md:text-xl mb-4 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            O amor de Cristo em ação
          </p>

          {/* Main heading */}
          <h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 md:mb-6 leading-tight animate-fade-in px-2"
            style={{ animationDelay: "0.2s" }}
          >
            Levando <span className="text-primary">esperança</span> e{" "}
            <span className="text-secondary">amor</span> para quem mais precisa
          </h1>

          {/* Description */}
          <p
            className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 md:mb-10 max-w-2xl animate-fade-in px-4"
            style={{ animationDelay: "0.3s" }}
          >
            Somos uma missão que manifesta o amor de Cristo de forma prática,
            levando alimento, palavra, amor e esperança para vidas em situação
            de vulnerabilidade.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-in w-full sm:w-auto px-4 sm:px-0"
            style={{ animationDelay: "0.4s" }}
          >
            <Button
              asChild
              size="lg"
              className="rounded-full px-6 sm:px-8 text-base sm:text-lg gap-2"
            >
              <a
                href="https://wa.me/+5547991430377?text=Olá! Gostaria de saber como posso ajudar a Missão 023"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Heart className="w-5 h-5" />
                Quero Ajudar
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-6 sm:px-8 text-base sm:text-lg gap-2 border-2 text-secondary border-secondary hover:text-secondary hover:bg-background/90"
            >
              <a
                href="https://wa.me/+5547991430377?text=Olá! Quero ser voluntário na Missão 023"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Users className="w-5 h-5" />
                Seja Voluntário
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

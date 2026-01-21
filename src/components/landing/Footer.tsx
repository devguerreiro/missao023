import { Instagram, MapPin, Heart, ExternalLink } from "lucide-react";
import logo from "@/assets/logo-missao023.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Logo and description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logo}
                alt="Missão 023"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-primary/30"
              />
              <span className="font-bold text-xl">Missão 023</span>
            </div>
            <p className="text-background/70 text-sm md:text-base mb-6 max-w-xs">
              O amor de Cristo em ação. Transformando vidas através de fé,
              esperança e amor.
            </p>
            {/* Social */}
            <a
              href="https://instagram.com/missao023"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-full text-sm font-medium transition-all hover:scale-105"
            >
              <Instagram className="w-4 h-4" />
              @missao023
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-base md:text-lg mb-4 text-primary">
              Links Rápidos
            </h3>
            <nav className="space-y-2 md:space-y-3">
              <a
                href="#sobre"
                className="block text-sm md:text-base text-background/70 hover:text-primary transition-colors"
              >
                Sobre Nós
              </a>
              <a
                href="#acoes"
                className="block text-sm md:text-base text-background/70 hover:text-primary transition-colors"
              >
                Nossas Ações
              </a>
              <a
                href="#voluntario"
                className="block text-sm md:text-base text-background/70 hover:text-primary transition-colors"
              >
                Seja Voluntário
              </a>
            </nav>
          </div>

          {/* Location */}
          <div>
            <h3 className="font-bold text-base md:text-lg mb-4 text-primary">
              Localização
            </h3>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm md:text-base text-background/90 font-medium">
                  Joinville
                </p>
                <p className="text-sm text-background/60">
                  Santa Catarina, Brasil
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div>
            <h3 className="font-bold text-base md:text-lg mb-4 text-primary">
              Faça Parte
            </h3>
            <p className="text-sm text-background/70 mb-4">
              Quer ajudar a transformar vidas? Entre em contato conosco!
            </p>
            <a
              href="https://wa.me/+5547991430377?text=Olá! Quero saber mais sobre a Missão 023"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 rounded-full text-sm font-medium text-primary-foreground transition-all hover:scale-105"
            >
              Fale Conosco
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-background/50 text-xs sm:text-sm text-center sm:text-left">
              © {currentYear} Missão 023. Todos os direitos reservados.
            </p>
            <p className="text-background/50 text-xs sm:text-sm flex items-center gap-1">
              Feito por{" "}
              <a
                href="https://linkedin.com/in/devguerreiro"
                className="text-primary font-bold"
                target="_blank"
              >
                devguerreiro
              </a>{" "}
              com{" "}
              <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-primary fill-primary" />{" "}
              para a glória de Deus
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Instagram, MapPin, Heart } from "lucide-react";
import logo from "@/assets/logo-missao023.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Logo and description */}
          <div>
            <img src={logo} alt="Missão 023" className="h-20 w-auto mb-4" />
            <p className="text-background/70 mb-6">
              O amor de Cristo em ação. Transformando vidas através de fé, esperança e amor.
            </p>
            <a
              href="https://instagram.com/missao023"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-background/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Links Rápidos</h3>
            <nav className="space-y-3">
              <a href="#sobre" className="block text-background/70 hover:text-primary transition-colors">
                Sobre Nós
              </a>
              <a href="#acoes" className="block text-background/70 hover:text-primary transition-colors">
                Nossas Ações
              </a>
              <a href="#voluntario" className="block text-background/70 hover:text-primary transition-colors">
                Seja Voluntário
              </a>
            </nav>
          </div>

          {/* Location */}
          <div>
            <h3 className="font-bold text-lg mb-4">Localização</h3>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-background/70">Joinville, Santa Catarina</span>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/50 text-sm">
              © 2024 Missão 023. Todos os direitos reservados.
            </p>
            <p className="text-background/50 text-sm flex items-center gap-1">
              Feito com <Heart className="w-4 h-4 text-primary fill-primary" /> para a glória de Deus
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { UtensilsCrossed, BookOpen, Heart, Home } from "lucide-react";

const Actions = () => {
  const actions = [
    {
      icon: UtensilsCrossed,
      title: "Distribuição de Alimentos",
      description: "Levamos alimentos e refeições para famílias e pessoas em situação de rua, garantindo que ninguém passe fome.",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=300&fit=crop",
    },
    {
      icon: BookOpen,
      title: "Apoio Espiritual",
      description: "Compartilhamos a palavra de Deus e oferecemos apoio espiritual, levando conforto e esperança.",
      image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=400&h=300&fit=crop",
    },
    {
      icon: Heart,
      title: "Acolhimento",
      description: "Acolhemos pessoas em vulnerabilidade com amor e dignidade, oferecendo escuta e cuidado genuíno.",
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=300&fit=crop",
    },
    {
      icon: Home,
      title: "Visitas Comunitárias",
      description: "Realizamos visitas em comunidades carentes, levando doações, palavras de ânimo e assistência.",
      image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=400&h=300&fit=crop",
    },
  ];

  return (
    <section id="acoes" className="py-12 sm:py-16 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
            Nossas <span className="text-secondary">Ações</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            Conheça as formas como colocamos o amor de Cristo em prática, 
            transformando vidas e comunidades através de ações concretas.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
          {actions.map((action) => (
            <div
              key={action.title}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <img
                  src={action.image}
                  alt={action.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 w-10 h-10 sm:w-12 sm:h-12 bg-secondary rounded-xl flex items-center justify-center">
                  <action.icon className="w-5 h-5 sm:w-6 sm:h-6 text-secondary-foreground" />
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3">
                  {action.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  {action.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Actions;

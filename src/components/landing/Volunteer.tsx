import { Users, Calendar, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Volunteer = () => {
  const benefits = [
    {
      icon: Users,
      text: "Faça parte de uma comunidade que faz a diferença",
    },
    {
      icon: Calendar,
      text: "Participe de ações regulares e especiais",
    },
    {
      icon: MapPin,
      text: "Atue em sua região e comunidade local",
    },
    {
      icon: MessageCircle,
      text: "Receba treinamento e apoio da equipe",
    },
  ];

  return (
    <section
      id="voluntario"
      className="py-12 sm:py-16 md:py-28 bg-secondary text-secondary-foreground relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-36 md:w-48 h-36 md:h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
                Seja um{" "}
                <span className="bg-primary text-white px-3 py-1 rounded-lg">
                  Voluntário
                </span>
              </h2>
              <p className="text-base sm:text-lg text-secondary-foreground/90 mb-6 md:mb-8">
                Você pode fazer parte desta missão! Precisamos de pessoas
                dispostas a doar seu tempo e amor para transformar vidas. Não
                importa sua idade ou habilidades – há espaço para todos que
                querem servir.
              </p>

              <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.text}
                    className="flex items-center gap-3 md:gap-4"
                  >
                    <div className="w-9 h-9 md:w-10 md:h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <p className="text-sm md:text-base text-secondary-foreground/90">
                      {benefit.text}
                    </p>
                  </div>
                ))}
              </div>

              <Button
                asChild
                size="lg"
                className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <a
                  href="https://wa.me/+5547991430377?text=Olá! Quero ser voluntário na Missão 023"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Quero ser voluntário
                </a>
              </Button>
            </div>

            <div className="relative order-1 md:order-2">
              <div className="aspect-square rounded-3xl overflow-hidden max-w-sm mx-auto md:max-w-none">
                <img
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=600&fit=crop"
                  alt="Voluntários em ação"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-4 -left-2 sm:-bottom-6 sm:-left-6 bg-card text-card-foreground p-4 sm:p-6 rounded-2xl shadow-xl max-w-[200px] sm:max-w-xs">
                <p className="text-xl sm:text-2xl font-bold text-primary mb-1">
                  +15
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Voluntários já fazem parte da nossa família
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Volunteer;

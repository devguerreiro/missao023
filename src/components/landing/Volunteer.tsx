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
    <section id="voluntario" className="py-20 md:py-28 bg-secondary text-secondary-foreground relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Seja um <span className="text-primary">Voluntário</span>
              </h2>
              <p className="text-lg text-secondary-foreground/90 mb-8">
                Você pode fazer parte desta missão! Precisamos de pessoas dispostas 
                a doar seu tempo e amor para transformar vidas. Não importa sua idade 
                ou habilidades – há espaço para todos que querem servir.
              </p>

              <div className="space-y-4 mb-8">
                {benefits.map((benefit) => (
                  <div key={benefit.text} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5" />
                    </div>
                    <p className="text-secondary-foreground/90">{benefit.text}</p>
                  </div>
                ))}
              </div>

              <Button
                asChild
                size="lg"
                className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <a
                  href="https://wa.me/5500000000000?text=Olá! Quero ser voluntário na Missão 023"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Quero ser voluntário
                </a>
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=600&fit=crop"
                  alt="Voluntários em ação"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-card text-card-foreground p-6 rounded-2xl shadow-xl max-w-xs">
                <p className="text-2xl font-bold text-primary mb-1">+15</p>
                <p className="text-sm text-muted-foreground">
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

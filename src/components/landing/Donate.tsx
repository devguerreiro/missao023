import { QrCode, Banknote, Apple, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Donate = () => {
  const donationWays = [
    {
      icon: QrCode,
      title: "PIX",
      description: "Doe de forma rápida e prática usando nossa chave PIX.",
      info: "missao023@email.com",
      label: "Chave PIX (e-mail)",
    },
    {
      icon: Banknote,
      title: "Transferência Bancária",
      description: "Faça uma transferência direta para nossa conta.",
      info: "Banco: 000 | Ag: 0000 | CC: 00000-0",
      label: "Dados bancários",
    },
    {
      icon: Apple,
      title: "Alimentos",
      description: "Doe alimentos não perecíveis para nossas ações.",
      info: "Entre em contato para combinar a entrega",
      label: "Doação física",
    },
  ];

  return (
    <section id="doar" className="py-20 md:py-28 bg-gradient-to-br from-accent via-background to-brand-blue-light">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Heart className="w-4 h-4" />
            <span className="font-medium">Faça parte desta missão</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Como <span className="text-primary">Ajudar</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Sua contribuição transforma vidas. Cada doação, por menor que seja, 
            representa alimento na mesa de uma família e esperança no coração de alguém.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {donationWays.map((way) => (
            <Card key={way.title} className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/30">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <way.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {way.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {way.description}
                </p>
                <div className="p-4 bg-muted rounded-xl">
                  <p className="text-xs text-muted-foreground mb-1">{way.label}</p>
                  <p className="font-mono text-sm font-semibold text-foreground break-all">
                    {way.info}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 max-w-2xl mx-auto text-center">
          <p className="text-muted-foreground">
            Toda doação é usada integralmente em nossas ações. 
            Entre em contato conosco para saber mais sobre como sua contribuição está fazendo a diferença.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Donate;

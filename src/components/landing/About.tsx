import { Hand, Cross, Wheat } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Hand,
      title: "Serviço e Acolhimento",
      description:
        "Estendemos as mãos para acolher e servir ao próximo com amor e compaixão.",
      color: "text-primary",
      bgColor: "bg-accent",
    },
    {
      icon: Wheat,
      title: "Provisão e Dignidade",
      description:
        "Levamos alimento e cuidado, garantindo dignidade para cada vida que tocamos.",
      color: "text-primary",
      bgColor: "bg-accent",
    },
    {
      icon: Cross,
      title: "Fé e Esperança",
      description:
        "Compartilhamos a esperança que encontramos em Cristo, fonte de toda transformação.",
      color: "text-primary",
      bgColor: "bg-accent",
    },
  ];

  return (
    <section id="sobre" className="py-12 sm:py-16 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-16 px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
            Sobre a <span className="text-primary">Missão 023</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            A Missão 023 nasceu com o propósito de manifestar o amor de Cristo
            de forma prática. Acreditamos que a fé verdadeira se expressa em
            ações concretas de cuidado e serviço ao próximo, especialmente
            àqueles em situação de vulnerabilidade.
          </p>
        </div>

        {/* Values cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto px-4">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group p-6 md:p-8 rounded-2xl bg-card border border-border hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-14 h-14 md:w-16 md:h-16 ${value.bgColor} rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform`}
              >
                <value.icon
                  className={`w-7 h-7 md:w-8 md:h-8 ${value.color}`}
                />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-foreground mb-2 md:mb-3">
                {value.title}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bible verse */}
        <div className="mt-10 md:mt-16 max-w-2xl mx-auto text-center px-4">
          <blockquote className="text-lg sm:text-xl md:text-2xl italic text-foreground/80 mb-3 md:mb-4">
            "Assim também a fé, se não tiver obras, é morta em si mesma."
          </blockquote>
          <cite className="text-sm md:text-base text-muted-foreground font-medium">
            — Tiago 2:17
          </cite>
        </div>
      </div>
    </section>
  );
};

export default About;

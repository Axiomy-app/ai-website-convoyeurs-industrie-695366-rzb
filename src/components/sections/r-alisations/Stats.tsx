'use client';

import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Users, Clock, Award } from 'lucide-react';
import { useState, useEffect } from 'react';

const DEFAULT_STATS = {
  title: 'Nos Performances',
  subtitle: 'Des chiffres qui témoignent de notre expertise en convoyage industriel',
  stats: [
    {
      id: '1',
      value: '500+',
      label: 'Convoyeurs fabriqués',
      description: 'Solutions sur mesure livrées',
      icon: 'award',
    },
    {
      id: '2',
      value: '15',
      label: "Années d'expérience",
      description: "Au service de l'industrie",
      icon: 'clock',
    },
    {
      id: '3',
      value: '200+',
      label: 'Clients satisfaits',
      description: 'Toutes industries confondues',
      icon: 'users',
    },
    {
      id: '4',
      value: '98%',
      label: 'Taux de satisfaction',
      description: 'Qualité reconnue',
      icon: 'trending',
    },
  ],
} as const;

type StatsProps = Partial<typeof DEFAULT_STATS>;

export default function Stats(props: StatsProps) {
  const config = { ...DEFAULT_STATS, ...props };
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('stats');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const getIcon = (iconName: string) => {
    const iconProps = { className: 'h-8 w-8 text-primary' };
    switch (iconName) {
      case 'award':
        return <Award {...iconProps} />;
      case 'clock':
        return <Clock {...iconProps} />;
      case 'users':
        return <Users {...iconProps} />;
      case 'trending':
        return <TrendingUp {...iconProps} />;
      default:
        return <Award {...iconProps} />;
    }
  };

  return (
    <section id="stats" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {config.stats.map((stat, idx) => (
            <Card
              key={stat.id}
              className={`bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">{getIcon(stat.icon)}</div>

                <div className="mb-2">
                  <span
                    className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary"
                    data-editable={`stats[${idx}].value`}
                  >
                    {stat.value}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold mb-2">
                  <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                </h3>

                <p className="text-sm text-muted-foreground">
                  <span data-editable={`stats[${idx}].description`}>{stat.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 lg:mt-16 text-center">
          <div className="bg-muted text-muted-foreground rounded-lg p-6 sm:p-8 max-w-4xl mx-auto">
            <p className="text-base sm:text-lg">
              <span className="font-semibold text-foreground">Notre engagement :</span>
              Chaque projet est unique et mérite une solution sur mesure. De l'étude de vos besoins
              à la livraison de votre convoyeur, nous vous accompagnons à chaque étape.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
}

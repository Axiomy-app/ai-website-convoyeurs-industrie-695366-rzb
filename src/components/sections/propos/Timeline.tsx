'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Calendar, TrendingUp, Users, Award, Building } from 'lucide-react';

const DEFAULT_TIMELINE = {
  title: 'Notre Histoire',
  subtitle: "15 ans d'évolution et de croissance continue",
  events: [
    {
      year: '2009',
      title: "Création de l'entreprise",
      description:
        'Lancement de notre activité de fabrication de convoyeurs industriels avec une équipe de 3 personnes.',
      icon: 'building',
      highlight: false,
    },
    {
      year: '2012',
      title: 'Premier grand contrat',
      description:
        'Signature de notre premier contrat majeur avec une entreprise agroalimentaire pour un système de convoyage complet.',
      icon: 'award',
      highlight: true,
    },
    {
      year: '2015',
      title: "Expansion de l'équipe",
      description:
        "Croissance de l'équipe à 12 collaborateurs et ouverture d'un nouvel atelier de fabrication de 800m².",
      icon: 'users',
      highlight: false,
    },
    {
      year: '2018',
      title: 'Innovation technologique',
      description:
        'Développement de notre première gamme de convoyeurs intelligents avec système de monitoring intégré.',
      icon: 'trending-up',
      highlight: true,
    },
    {
      year: '2021',
      title: 'Certification qualité',
      description:
        'Obtention de la certification ISO 9001 et expansion vers de nouveaux secteurs industriels.',
      icon: 'check-circle',
      highlight: false,
    },
    {
      year: '2024',
      title: "Aujourd'hui",
      description:
        'Plus de 200 projets réalisés, 25 collaborateurs et une expertise reconnue dans tous les secteurs industriels.',
      icon: 'calendar',
      highlight: true,
    },
  ],
} as const;

type TimelineProps = Partial<typeof DEFAULT_TIMELINE>;

export default function Timeline(props: TimelineProps) {
  const config = { ...DEFAULT_TIMELINE, ...props };

  const getIcon = (iconName: string) => {
    const iconMap = {
      building: Building,
      award: Award,
      users: Users,
      'trending-up': TrendingUp,
      'check-circle': CheckCircle,
      calendar: Calendar,
    };
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Calendar;
    return <IconComponent className="h-6 w-6" />;
  };

  return (
    <section id="timeline" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Vertical line - hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-border h-full"></div>

          {/* Timeline Events */}
          <div className="space-y-8 md:space-y-12">
            {config.events.map((event, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col md:flex-row items-center ${
                  idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10"></div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${idx % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <Card
                    className={`${event.highlight ? 'bg-primary/5 border-primary/20' : 'bg-card'} transition-all duration-300 hover:shadow-lg`}
                  >
                    <CardContent className="p-6">
                      {/* Year Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <Badge
                          variant={event.highlight ? 'default' : 'secondary'}
                          className="text-sm font-semibold"
                        >
                          <span data-editable={`events[${idx}].year`}>{event.year}</span>
                        </Badge>
                        <div
                          className={`p-2 rounded-lg ${event.highlight ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
                        >
                          {getIcon(event.icon)}
                        </div>
                      </div>

                      {/* Event Title */}
                      <h3 className="text-xl font-bold mb-3">
                        <span data-editable={`events[${idx}].title`}>{event.title}</span>
                      </h3>

                      {/* Event Description */}
                      <p className="text-muted-foreground leading-relaxed">
                        <span data-editable={`events[${idx}].description`}>
                          {event.description}
                        </span>
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Mobile timeline indicator */}
                <div className="md:hidden flex items-center w-full my-4">
                  <div className="flex-1 h-px bg-border"></div>
                  <div className="mx-4 w-3 h-3 bg-primary rounded-full"></div>
                  <div className="flex-1 h-px bg-border"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-muted-foreground mb-4">
            Une histoire de croissance continue et d'innovation
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-primary" />
              <span>+200 projets réalisés</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span>25 collaborateurs</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              <span>Certification ISO 9001</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

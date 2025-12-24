'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, Users, Wrench, Award, Shield } from 'lucide-react';

const DEFAULT_BENEFITS = {
  title: 'Pourquoi Choisir Nos Services ?',
  subtitle: 'Les avantages qui font la différence',
  benefits: [
    {
      icon: 'CheckCircle',
      title: 'Étude Personnalisée',
      description:
        'Analyse complète de vos besoins pour une solution sur mesure adaptée à votre industrie',
    },
    {
      icon: 'Wrench',
      title: 'Fabrication Française',
      description:
        'Conception et fabrication entièrement réalisées en France avec des matériaux de qualité',
    },
    {
      icon: 'Clock',
      title: 'Délais Respectés',
      description:
        'Engagement sur les délais de livraison avec suivi en temps réel de votre projet',
    },
    {
      icon: 'Users',
      title: 'Expertise Métier',
      description:
        "Plus de 15 ans d'expérience dans le convoyage industriel pour tous secteurs d'activité",
    },
    {
      icon: 'Award',
      title: 'Qualité Certifiée',
      description: 'Respect des normes industrielles les plus strictes et certification qualité',
    },
    {
      icon: 'Shield',
      title: 'Garantie & SAV',
      description:
        'Garantie étendue et service après-vente réactif pour assurer la continuité de votre production',
    },
  ],
} as const;

type BenefitsProps = Partial<typeof DEFAULT_BENEFITS>;

const iconMap = {
  CheckCircle,
  Clock,
  Users,
  Wrench,
  Award,
  Shield,
};

export default function Benefits(props: BenefitsProps) {
  const config = { ...DEFAULT_BENEFITS, ...props };

  return (
    <section id="benefits" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <span data-editable="badgeText">Nos Avantages</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.benefits.map((benefit, idx) => {
            const IconComponent = iconMap[benefit.icon as keyof typeof iconMap] || CheckCircle;

            return (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group"
              >
                <CardContent className="p-8">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold">
                      <span data-editable={`benefits[${idx}].title`}>{benefit.title}</span>
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`benefits[${idx}].description`}>
                        {benefit.description}
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-muted/50 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              <span data-editable="ctaTitle">Prêt à optimiser votre chaîne de production ?</span>
            </h3>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              <span data-editable="ctaDescription">
                Contactez-nous pour une étude gratuite de vos besoins en convoyage industriel
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium">
                <span data-editable="ctaPrimary">Demander un devis</span>
              </div>
              <div className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-medium">
                <span data-editable="ctaSecondary">Voir nos réalisations</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

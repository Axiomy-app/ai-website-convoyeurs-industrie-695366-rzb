'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Cog, Wrench, Truck, Factory, ArrowRight, CheckCircle } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SERVICES = {
  title: "Nos Domaines d'Expertise",
  subtitle: 'Solutions complètes pour tous vos besoins de convoyage industriel',
  ctaText: 'Demander un devis',
  ctaHref: '/contact',
  services: [
    {
      id: 'etude-conception',
      title: 'Étude & Conception',
      description:
        'Analyse approfondie de vos besoins et conception sur mesure de solutions de convoyage adaptées à votre industrie.',
      icon: 'cog',
      features: ['Analyse des besoins', 'Plans techniques détaillés', 'Simulation 3D'],
      industries: ['Agroalimentaire', 'Automobile', 'Pharmaceutique'],
    },
    {
      id: 'fabrication',
      title: 'Fabrication Sur Mesure',
      description:
        'Production de convoyeurs industriels haute qualité dans nos ateliers avec des matériaux premium et un savoir-faire artisanal.',
      icon: 'factory',
      features: ['Matériaux premium', 'Contrôle qualité', 'Normes industrielles'],
      industries: ['Logistique', 'Chimie', 'Métallurgie'],
    },
    {
      id: 'installation',
      title: 'Installation & Maintenance',
      description:
        'Installation professionnelle sur site et service de maintenance préventive pour garantir la performance optimale de vos équipements.',
      icon: 'wrench',
      features: ['Installation rapide', 'Formation équipes', 'Maintenance préventive'],
      industries: ['Textile', 'Électronique', 'Cosmétique'],
    },
    {
      id: 'transport',
      title: 'Transport & Logistique',
      description:
        'Solutions de transport sécurisé et logistique complète pour la livraison de vos convoyeurs partout en France.',
      icon: 'truck',
      features: ['Transport sécurisé', 'Livraison France', 'Suivi en temps réel'],
      industries: ['Toutes industries', 'Export', 'Projets spéciaux'],
    },
  ],
} as const;

type ServicesProps = Partial<typeof DEFAULT_SERVICES>;

export default function Services(props: ServicesProps) {
  const config = { ...DEFAULT_SERVICES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const iconMap = {
      cog: Cog,
      factory: Factory,
      wrench: Wrench,
      truck: Truck,
    };
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Cog;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="services" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 mb-16">
          {config.services.map((service, idx) => (
            <Card
              key={service.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start gap-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg group-hover:scale-110 transition-transform duration-300">
                    {getIcon(service.icon)}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl sm:text-2xl mb-2">
                      <span data-editable={`services[${idx}].title`}>{service.title}</span>
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      <span data-editable={`services[${idx}].description`}>
                        {service.description}
                      </span>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Features */}
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Prestations incluses :</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span data-editable={`services[${idx}].features[${featureIdx}]`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Industries */}
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Secteurs d'activité :</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.industries.map((industry, industryIdx) => (
                      <Badge key={industryIdx} variant="secondary" className="text-xs">
                        <span data-editable={`services[${idx}].industries[${industryIdx}]`}>
                          {industry}
                        </span>
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-muted text-muted-foreground rounded-lg p-8 sm:p-12">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground">
            Prêt à démarrer votre projet ?
          </h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Contactez-nous pour une étude personnalisée de vos besoins en convoyage industriel.
          </p>
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 group"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}

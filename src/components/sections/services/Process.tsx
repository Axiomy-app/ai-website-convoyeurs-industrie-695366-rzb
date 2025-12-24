'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, ClipboardList, Cog, Truck, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PROCESS = {
  title: 'Notre Méthode de Travail',
  subtitle: 'Un processus éprouvé pour garantir votre satisfaction',
  description:
    "De l'analyse de vos besoins à la livraison de votre convoyeur, nous suivons une méthode rigoureuse pour assurer la qualité et la performance de nos solutions industrielles.",
  steps: [
    {
      id: '1',
      title: 'Étude du Besoin',
      description:
        'Analyse approfondie de vos contraintes techniques, dimensionnelles et environnementales pour définir la solution optimale.',
      icon: 'ClipboardList',
      duration: '1-2 semaines',
      deliverables: ['Cahier des charges', 'Étude de faisabilité', 'Devis détaillé'],
    },
    {
      id: '2',
      title: 'Conception',
      description:
        'Développement des plans techniques et validation des spécifications avec votre équipe avant la phase de production.',
      icon: 'Cog',
      duration: '2-3 semaines',
      deliverables: ['Plans techniques', 'Modélisation 3D', 'Validation client'],
    },
    {
      id: '3',
      title: 'Fabrication',
      description:
        'Production de votre convoyeur dans nos ateliers avec un suivi qualité rigoureux et des points de contrôle réguliers.',
      icon: 'CheckCircle',
      duration: '3-6 semaines',
      deliverables: ['Fabrication', 'Tests qualité', 'Documentation technique'],
    },
    {
      id: '4',
      title: 'Livraison & Installation',
      description:
        'Transport sécurisé et installation sur site avec formation de vos équipes et mise en service complète.',
      icon: 'Truck',
      duration: '1 semaine',
      deliverables: ['Livraison', 'Installation', 'Formation', 'SAV'],
    },
  ],
  ctaText: 'Démarrer votre projet',
  ctaHref: '/contact',
  processHighlight: 'Délai moyen : 6 à 12 semaines selon la complexité',
} as const;

type ProcessProps = Partial<typeof DEFAULT_PROCESS>;

const getIcon = (iconName: string) => {
  const icons = {
    ClipboardList,
    Cog,
    CheckCircle,
    Truck,
  };
  const IconComponent = icons[iconName as keyof typeof icons] || ClipboardList;
  return IconComponent;
};

export default function Process(props: ProcessProps) {
  const config = { ...DEFAULT_PROCESS, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="process" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid gap-8 md:gap-12">
          {config.steps.map((step, idx) => {
            const IconComponent = getIcon(step.icon);
            const isEven = idx % 2 === 0;

            return (
              <div
                key={step.id}
                className={`grid lg:grid-cols-2 gap-8 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className={`${!isEven ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary text-primary-foreground p-3 rounded-full">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <Badge variant="secondary" className="text-sm">
                      <span data-editable={`steps[${idx}].duration`}>{step.duration}</span>
                    </Badge>
                  </div>

                  <h3 className="text-2xl font-bold mb-4">
                    <span className="text-primary mr-3">{step.id}.</span>
                    <span data-editable={`steps[${idx}].title`}>{step.title}</span>
                  </h3>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    <span data-editable={`steps[${idx}].description`}>{step.description}</span>
                  </p>

                  <div>
                    <h4 className="font-semibold mb-3 text-foreground">Livrables :</h4>
                    <ul className="space-y-2">
                      {step.deliverables.map((deliverable, deliverableIdx) => (
                        <li key={deliverableIdx} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                          <span
                            className="text-muted-foreground"
                            data-editable={`steps[${idx}].deliverables[${deliverableIdx}]`}
                          >
                            {deliverable}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Visual */}
                <div className={`${!isEven ? 'lg:order-1' : ''}`}>
                  <Card className="bg-card text-card-foreground border-border">
                    <CardContent className="p-8">
                      <div className="text-center">
                        <div className="bg-primary/10 text-primary p-6 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                          <IconComponent className="h-12 w-12" />
                        </div>
                        <div className="text-6xl font-bold text-primary mb-2">{step.id}</div>
                        <div className="text-lg font-semibold text-foreground">
                          <span data-editable={`steps[${idx}].title`}>{step.title}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process Highlight & CTA */}
        <div className="mt-16 text-center">
          <Card className="bg-primary text-primary-foreground max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold mb-4">
                <span data-editable="processHighlight">{config.processHighlight}</span>
              </h3>
              <Button
                onClick={handleCTAClick}
                variant="secondary"
                size="lg"
                className="bg-background text-foreground hover:bg-background/90"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

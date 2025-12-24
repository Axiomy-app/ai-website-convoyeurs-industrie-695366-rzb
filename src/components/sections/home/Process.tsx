'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Search, Wrench, Truck } from 'lucide-react';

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
        'Analyse approfondie de vos contraintes techniques, environnementales et de production pour définir la solution optimale.',
      icon: 'search',
      duration: '1-2 semaines',
      deliverables: ['Cahier des charges', 'Étude de faisabilité', 'Devis détaillé'],
    },
    {
      id: '2',
      title: 'Conception & Plans',
      description:
        'Développement des plans techniques détaillés et validation avec votre équipe avant la phase de fabrication.',
      icon: 'wrench',
      duration: '2-3 semaines',
      deliverables: ['Plans techniques', 'Modélisation 3D', 'Validation client'],
    },
    {
      id: '3',
      title: 'Fabrication',
      description:
        'Production de votre convoyeur dans nos ateliers avec un contrôle qualité rigoureux à chaque étape.',
      icon: 'check',
      duration: '3-6 semaines',
      deliverables: ['Tests qualité', 'Documentation technique', 'Formation équipe'],
    },
    {
      id: '4',
      title: 'Livraison & Installation',
      description:
        'Transport sécurisé, installation sur site et mise en service avec accompagnement de vos équipes.',
      icon: 'truck',
      duration: '1 semaine',
      deliverables: ['Installation complète', 'Formation utilisateurs', 'Garantie & SAV'],
    },
  ],
} as const;

type ProcessProps = Partial<typeof DEFAULT_PROCESS>;

export default function Process(props: ProcessProps) {
  const config = { ...DEFAULT_PROCESS, ...props };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'search':
        return <Search className="h-8 w-8" />;
      case 'wrench':
        return <Wrench className="h-8 w-8" />;
      case 'check':
        return <CheckCircle className="h-8 w-8" />;
      case 'truck':
        return <Truck className="h-8 w-8" />;
      default:
        return <CheckCircle className="h-8 w-8" />;
    }
  };

  return (
    <section id="process" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid gap-8 md:gap-12">
          {config.steps.map((step, idx) => (
            <div key={step.id} className="relative">
              {/* Connection Line */}
              {idx < config.steps.length - 1 && (
                <div className="hidden md:block absolute left-1/2 top-32 w-px h-16 bg-border transform -translate-x-1/2 z-0" />
              )}

              {/* Step Card */}
              <Card className="relative z-10 bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 items-center">
                    {/* Step Info */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-primary text-primary-foreground p-3 rounded-full">
                          {getIcon(step.icon)}
                        </div>
                        <Badge
                          variant="secondary"
                          className="bg-secondary text-secondary-foreground"
                        >
                          <span data-editable={`steps[${idx}].id`}>Étape {step.id}</span>
                        </Badge>
                      </div>
                      <h3 className="text-2xl font-bold">
                        <span data-editable={`steps[${idx}].title`}>{step.title}</span>
                      </h3>
                      <p className="text-muted-foreground">
                        <span data-editable={`steps[${idx}].description`}>{step.description}</span>
                      </p>
                    </div>

                    {/* Duration */}
                    <div className="bg-muted text-muted-foreground p-6 rounded-lg text-center">
                      <div className="text-sm font-medium mb-2">Durée estimée</div>
                      <div className="text-2xl font-bold text-foreground">
                        <span data-editable={`steps[${idx}].duration`}>{step.duration}</span>
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-foreground">Livrables</h4>
                      <ul className="space-y-2">
                        {step.deliverables.map((deliverable, deliverableIdx) => (
                          <li
                            key={deliverableIdx}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                            <span data-editable={`steps[${idx}].deliverables[${deliverableIdx}]`}>
                              {deliverable}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-primary text-primary-foreground p-8 rounded-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Prêt à démarrer votre projet ?</h3>
            <p className="text-primary-foreground/90 mb-6">
              Contactez-nous pour une étude personnalisée de vos besoins en convoyage industriel.
            </p>
            <div className="bg-primary-foreground text-primary px-6 py-3 rounded-lg font-semibold inline-block">
              Demander un devis gratuit
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

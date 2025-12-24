'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin, Clock, Users, Wrench, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CONTACT = {
  title: 'Contactez Nos Experts',
  subtitle:
    'Prêt à démarrer votre projet ? Nos équipes sont à votre disposition pour étudier vos besoins et vous proposer la solution idéale.',
  primaryCtaText: 'Nous écrire',
  primaryCtaHref: '/contact-form',
  secondaryCtaText: 'Voir nos réalisations',
  secondaryCtaHref: '/portfolio',
  expertiseTitle: 'Notre Expertise',
  expertiseDescription: 'Des solutions de convoyage sur mesure pour toutes les industries',
  expertiseAreas: [
    'Étude technique personnalisée',
    'Conception sur mesure',
    'Fabrication industrielle',
  ],
  processTitle: 'Notre Processus',
  processSteps: [
    {
      icon: 'Users',
      title: 'Analyse des besoins',
      description: 'Étude approfondie de vos contraintes et objectifs',
    },
    {
      icon: 'Wrench',
      title: 'Conception technique',
      description: 'Développement de la solution optimale',
    },
    {
      icon: 'Clock',
      title: 'Fabrication',
      description: 'Réalisation selon vos spécifications',
    },
  ],
  availabilityTitle: 'Disponibilité',
  availabilityText: 'Nos experts sont disponibles pour discuter de votre projet',
  contactMethodsTitle: 'Méthodes de Contact',
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="h-8 w-8" />;
      case 'Wrench':
        return <Wrench className="h-8 w-8" />;
      case 'Clock':
        return <Clock className="h-8 w-8" />;
      default:
        return <Users className="h-8 w-8" />;
    }
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={handlePrimaryClick}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Mail className="mr-2 h-5 w-5" />
              <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Expertise Section */}
          <Card className="bg-card text-card-foreground">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">
                <span data-editable="expertiseTitle">{config.expertiseTitle}</span>
              </h2>
              <p className="text-muted-foreground mb-6">
                <span data-editable="expertiseDescription">{config.expertiseDescription}</span>
              </p>
              <div className="space-y-3">
                {config.expertiseAreas.map((area, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      <Wrench className="h-4 w-4" />
                    </Badge>
                    <span data-editable={`expertiseAreas[${idx}]`}>{area}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Process Section */}
          <Card className="bg-muted text-muted-foreground">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-foreground">
                <span data-editable="processTitle">{config.processTitle}</span>
              </h2>
              <div className="space-y-6">
                {config.processSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="bg-primary text-primary-foreground p-3 rounded-lg flex-shrink-0">
                      {getIcon(step.icon)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">
                        <span data-editable={`processSteps[${idx}].title`}>{step.title}</span>
                      </h3>
                      <p className="text-sm">
                        <span data-editable={`processSteps[${idx}].description`}>
                          {step.description}
                        </span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Availability Section */}
        <div className="mt-16 text-center">
          <Card className="bg-accent text-accent-foreground max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold mb-4">
                <span data-editable="availabilityTitle">{config.availabilityTitle}</span>
              </h3>
              <p className="mb-6">
                <span data-editable="availabilityText">{config.availabilityText}</span>
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Badge variant="outline" className="border-border">
                  <Mail className="mr-2 h-4 w-4" />
                  <span data-editable="contactMethodsTitle">{config.contactMethodsTitle}</span>
                </Badge>
                <Badge variant="outline" className="border-border">
                  <Clock className="mr-2 h-4 w-4" />
                  Réponse rapide
                </Badge>
                <Badge variant="outline" className="border-border">
                  <Users className="mr-2 h-4 w-4" />
                  Experts disponibles
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

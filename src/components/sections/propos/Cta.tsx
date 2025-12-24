'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Phone, ArrowRight, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CTA = {
  title: 'Prêt à Optimiser Votre Production ?',
  subtitle: 'Contactez-nous pour une étude gratuite de vos besoins en convoyage industriel',
  primaryCtaText: 'Demander une étude gratuite',
  primaryCtaHref: '/contact',
  secondaryCtaText: 'Appeler maintenant',
  phone: '01 23 45 67 89',
  phoneHref: 'tel:0123456789',
  benefits: ['Étude personnalisée gratuite', 'Devis sous 48h', 'Expertise reconnue'],
  backgroundPattern: true,
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();
  const [isHovered, setIsHovered] = useState(false);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handlePhoneClick = () => {
    window.location.href = config.phoneHref;
  };

  return (
    <section id="cta" className="relative bg-primary text-primary-foreground py-20 overflow-hidden">
      {/* Background Pattern */}
      {config.backgroundPattern && (
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-background/20 to-transparent" />
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="grid grid-cols-12 gap-4 h-full opacity-30">
              {Array.from({ length: 48 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-primary-foreground/10 rounded-sm animate-pulse"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Content */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              <span data-editable="title">{config.title}</span>
            </h2>
            <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>

            {/* Benefits List */}
            <div className="flex flex-wrap justify-center gap-6 mb-10">
              {config.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-2 text-primary-foreground/90">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span
                    className="text-sm sm:text-base font-medium"
                    data-editable={`benefits[${idx}]`}
                  >
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Primary CTA */}
            <Button
              onClick={handlePrimaryClick}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl group"
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
            >
              <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
              <ArrowRight
                className={`ml-2 w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
              />
            </Button>

            {/* Secondary CTA - Phone */}
            <Card className="bg-primary-foreground/10 border-primary-foreground/20 backdrop-blur-sm">
              <CardContent className="p-4">
                <Button
                  onClick={handlePhoneClick}
                  variant="ghost"
                  size="lg"
                  className="text-primary-foreground hover:bg-primary-foreground/10 px-6 py-3 rounded-lg transition-all duration-300 group"
                  data-editable-href="phoneHref"
                  data-href={config.phoneHref}
                >
                  <Phone className="w-5 h-5 mr-3 group-hover:animate-pulse" />
                  <div className="text-left">
                    <div className="text-sm font-medium">
                      <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                    </div>
                    <div className="text-lg font-bold">
                      <span data-editable="phone">{config.phone}</span>
                    </div>
                  </div>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Trust Indicator */}
          <div className="mt-8 text-center">
            <p className="text-sm text-primary-foreground/70">
              Réponse garantie sous 24h • Devis gratuit • Expertise depuis 15 ans
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background/20 to-transparent" />
    </section>
  );
}

'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Phone, ArrowRight, CheckCircle } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState } from 'react';

const DEFAULT_CTA = {
  title: 'Prêt à Optimiser Votre Production ?',
  subtitle: 'Contactez-nous pour une étude gratuite de vos besoins en convoyage industriel',
  primaryCtaText: 'Demander une étude gratuite',
  primaryCtaHref: '/contact',
  secondaryCtaText: 'Appeler maintenant',
  phone: '01 23 45 67 89',
  phoneHref: 'tel:0123456789',
  benefits: ['Étude personnalisée gratuite', 'Devis sous 48h', 'Expertise reconnue'],
  urgencyText: 'Réponse garantie sous 24h',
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
          <div className="absolute inset-0 bg-gradient-to-br from-primary-foreground/20 to-transparent" />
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
            <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>

            {/* Benefits List */}
            <div className="flex flex-wrap justify-center gap-6 mb-10">
              {config.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-2 text-primary-foreground/95">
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
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button
              size="lg"
              onClick={handlePrimaryClick}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl group"
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
            >
              <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
              <ArrowRight
                className={`ml-2 w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
              />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handlePhoneClick}
              className="bg-transparent border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300"
              data-editable-href="phoneHref"
              data-href={config.phoneHref}
            >
              <Phone className="mr-2 w-5 h-5" />
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Phone Number Display */}
          <div className="mb-6">
            <p className="text-primary-foreground/80 text-sm mb-2">
              <span data-editable="urgencyText">{config.urgencyText}</span>
            </p>
            <a
              href={config.phoneHref}
              className="text-2xl font-bold text-accent hover:text-accent/90 transition-colors duration-200"
              data-editable-href="phoneHref"
              data-href={config.phoneHref}
            >
              <span data-editable="phone">{config.phone}</span>
            </a>
          </div>

          {/* Trust Indicators */}
          <Card className="bg-primary-foreground/10 border-primary-foreground/20 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-3">
                    <CheckCircle className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="font-semibold text-primary-foreground mb-1">Expertise</h3>
                  <p className="text-sm text-primary-foreground/80">Solutions sur mesure</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-3">
                    <Phone className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="font-semibold text-primary-foreground mb-1">Réactivité</h3>
                  <p className="text-sm text-primary-foreground/80">Réponse rapide</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-3">
                    <ArrowRight className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="font-semibold text-primary-foreground mb-1">Qualité</h3>
                  <p className="text-sm text-primary-foreground/80">Fabrication française</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

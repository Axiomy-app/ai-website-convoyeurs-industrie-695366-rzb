'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Calendar, MapPin, Users, Clock, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CASE_STUDIES = {
  title: 'Études de Cas Détaillées',
  subtitle: 'Analyse approfondie de nos projets les plus significatifs',
  viewAllText: 'Voir tous les projets',
  viewAllHref: '/projets',
  caseStudies: [
    {
      id: '1',
      title: 'Ligne de Convoyage Automobile - PSA',
      industry: 'Automobile',
      location: 'Sochaux, France',
      duration: '8 semaines',
      teamSize: '6 ingénieurs',
      imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop',
      imageAlt: 'Ligne de convoyage automobile moderne',
      description:
        "Conception et installation d'une ligne de convoyage automatisée pour l'assemblage de véhicules, intégrant des systèmes de tri intelligent et de contrôle qualité.",
      challenges: [
        'Intégration dans une ligne existante',
        "Contraintes d'espace réduites",
        'Cadence de 120 véhicules/heure',
      ],
      solutions: [
        'Convoyeurs modulaires sur mesure',
        'Système de guidage laser',
        'Interface de contrôle centralisée',
      ],
      results: [
        'Augmentation de 35% de la productivité',
        'Réduction de 50% des erreurs',
        'ROI atteint en 18 mois',
      ],
      detailsHref: '/projets/psa-automobile',
    },
    {
      id: '2',
      title: 'Système de Tri Pharmaceutique - Sanofi',
      industry: 'Pharmaceutique',
      location: 'Lyon, France',
      duration: '12 semaines',
      teamSize: '4 spécialistes',
      imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
      imageAlt: 'Système de convoyage pharmaceutique',
      description:
        "Développement d'un système de convoyage haute précision pour le tri et l'emballage de produits pharmaceutiques, respectant les normes GMP les plus strictes.",
      challenges: [
        'Conformité réglementaire stricte',
        'Traçabilité complète requise',
        'Environnement stérile',
      ],
      solutions: [
        'Matériaux certifiés FDA',
        'Système de traçabilité RFID',
        'Nettoyage automatisé CIP',
      ],
      results: [
        '100% de conformité réglementaire',
        'Traçabilité en temps réel',
        'Réduction de 60% des contaminations',
      ],
      detailsHref: '/projets/sanofi-pharmaceutique',
    },
  ],
} as const;

type CaseStudiesProps = Partial<typeof DEFAULT_CASE_STUDIES>;

export default function Casestudies(props: CaseStudiesProps) {
  const config = { ...DEFAULT_CASE_STUDIES, ...props };
  const navigate = useSmartNavigation();
  const [selectedStudy, setSelectedStudy] = useState<string | null>(null);

  const handleViewDetails = (href: string) => {
    navigate(href);
  };

  const handleViewAll = () => {
    navigate(config.viewAllHref);
  };

  return (
    <section id="case-studies" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid gap-12 lg:gap-16">
          {config.caseStudies.map((study, idx) => (
            <Card
              key={study.id}
              className={`bg-card text-card-foreground border-border transition-all duration-300 hover:shadow-lg ${
                selectedStudy === study.id ? 'ring-2 ring-primary' : ''
              }`}
              onMouseEnter={() => setSelectedStudy(study.id)}
              onMouseLeave={() => setSelectedStudy(null)}
            >
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Image */}
                <div className="relative h-64 lg:h-full min-h-[300px] overflow-hidden rounded-t-lg lg:rounded-l-lg lg:rounded-t-none">
                  <Image
                    src={study.imageUrl}
                    alt={study.imageAlt}
                    data-editable-src={`caseStudies[${idx}].imageUrl`}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary text-primary-foreground">
                      <span data-editable={`caseStudies[${idx}].industry`}>{study.industry}</span>
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8">
                  <CardHeader className="p-0 mb-6">
                    <CardTitle className="text-2xl lg:text-3xl mb-4">
                      <span data-editable={`caseStudies[${idx}].title`}>{study.title}</span>
                    </CardTitle>

                    {/* Meta Information */}
                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span data-editable={`caseStudies[${idx}].location`}>{study.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span data-editable={`caseStudies[${idx}].duration`}>{study.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span data-editable={`caseStudies[${idx}].teamSize`}>{study.teamSize}</span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="p-0">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      <span data-editable={`caseStudies[${idx}].description`}>
                        {study.description}
                      </span>
                    </p>

                    {/* Key Results */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3 text-foreground">Résultats Clés</h4>
                      <div className="space-y-2">
                        {study.results.map((result, resultIdx) => (
                          <div key={resultIdx} className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              <span data-editable={`caseStudies[${idx}].results[${resultIdx}]`}>
                                {result}
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA Button */}
                    <Button
                      onClick={() => handleViewDetails(study.detailsHref)}
                      data-editable-href={`caseStudies[${idx}].detailsHref`}
                      data-href={study.detailsHref}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 group"
                    >
                      Voir le détail du projet
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            onClick={handleViewAll}
            data-editable-href="viewAllHref"
            data-href={config.viewAllHref}
            variant="outline"
            size="lg"
            className="border-border text-foreground hover:bg-accent hover:text-accent-foreground"
          >
            <span data-editable="viewAllText">{config.viewAllText}</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}

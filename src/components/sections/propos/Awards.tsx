'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Shield, CheckCircle, Star } from 'lucide-react';

const DEFAULT_AWARDS = {
  title: 'Reconnaissances & Certifications',
  subtitle: 'Notre expertise reconnue par nos pairs et organismes officiels',
  awards: [
    {
      id: '1',
      title: 'Prix Innovation Industrielle 2023',
      organization: "Chambre de Commerce et d'Industrie",
      year: '2023',
      description: "Récompense pour l'innovation dans les solutions de convoyage automatisé",
    },
    {
      id: '2',
      title: 'Trophée Excellence Technique',
      organization: 'Syndicat des Équipementiers Industriels',
      year: '2022',
      description: 'Distinction pour la qualité exceptionnelle de nos installations',
    },
    {
      id: '3',
      title: 'Label Entreprise Responsable',
      organization: 'Région Nouvelle-Aquitaine',
      year: '2023',
      description: 'Reconnaissance de notre engagement environnemental et social',
    },
  ],
  certifications: [
    {
      id: '1',
      name: 'Qualification RGE',
      fullName: "Reconnu Garant de l'Environnement",
      validUntil: '2025',
    },
    {
      id: '2',
      name: 'Habilitation B2V',
      fullName: 'Habilitation électrique B2V',
      validUntil: '2024',
    },
    {
      id: '3',
      name: 'CACES R489',
      fullName: 'Formation sécurité CACES R489',
      validUntil: '2026',
    },
    {
      id: '4',
      name: 'EN 1090',
      fullName: 'Certification soudage EN 1090',
      validUntil: '2025',
    },
  ],
} as const;

type AwardsProps = Partial<typeof DEFAULT_AWARDS>;

export default function Awards(props: AwardsProps) {
  const config = { ...DEFAULT_AWARDS, ...props };

  return (
    <section id="awards" className="bg-background text-foreground py-16 lg:py-24">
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

        <div className="grid gap-12 lg:gap-16">
          {/* Awards Section */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold">Récompenses & Prix</h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {config.awards.map((award, idx) => (
                <Card
                  key={award.id}
                  className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-accent text-accent-foreground p-2 rounded-lg shrink-0">
                        <Star className="h-5 w-5" />
                      </div>
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-semibold text-lg leading-tight">
                            <span data-editable={`awards[${idx}].title`}>{award.title}</span>
                          </h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            <span data-editable={`awards[${idx}].organization`}>
                              {award.organization}
                            </span>
                          </p>
                        </div>
                        <Badge
                          variant="secondary"
                          className="bg-secondary text-secondary-foreground"
                        >
                          <span data-editable={`awards[${idx}].year`}>{award.year}</span>
                        </Badge>
                        <p className="text-sm text-muted-foreground">
                          <span data-editable={`awards[${idx}].description`}>
                            {award.description}
                          </span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold">Certifications & Qualifications</h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {config.certifications.map((cert, idx) => (
                <Card
                  key={cert.id}
                  className="bg-card text-card-foreground border-border hover:shadow-md transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <div className="bg-accent text-accent-foreground p-2 rounded-lg shrink-0">
                        <CheckCircle className="h-4 w-4" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold">
                          <span data-editable={`certifications[${idx}].name`}>{cert.name}</span>
                        </h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          <span data-editable={`certifications[${idx}].fullName`}>
                            {cert.fullName}
                          </span>
                        </p>
                        <Badge variant="outline" className="text-xs border-border">
                          Valide jusqu'en{' '}
                          <span data-editable={`certifications[${idx}].validUntil`}>
                            {cert.validUntil}
                          </span>
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Indicator */}
        <div className="mt-16 text-center">
          <div className="bg-muted text-muted-foreground p-8 rounded-lg">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-semibold text-foreground">Garantie Qualité</span>
            </div>
            <p className="text-sm max-w-2xl mx-auto">
              Nos certifications sont régulièrement auditées et renouvelées pour vous garantir le
              plus haut niveau de qualité et de conformité dans tous nos projets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Filter, ExternalLink, Calendar, MapPin } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const DEFAULT_PORTFOLIO = {
  title: 'Portfolio de Nos Installations',
  subtitle: 'Projets réalisés dans différents secteurs industriels',
  filterCategories: [
    'Tous',
    'Agroalimentaire',
    'Automobile',
    'Logistique',
    'Chimie',
    'Pharmaceutique',
  ],
  projects: [
    {
      id: '1',
      title: 'Ligne de convoyage automatisée',
      category: 'Agroalimentaire',
      client: 'Industrie Alimentaire XYZ',
      location: 'Lyon, France',
      year: '2024',
      description:
        'Système de convoyage haute cadence pour ligne de production alimentaire avec contrôle qualité intégré.',
      imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop',
      imageAlt: 'Ligne de convoyage agroalimentaire',
    },
    {
      id: '2',
      title: 'Convoyeur modulaire automobile',
      category: 'Automobile',
      client: 'Constructeur Auto ABC',
      location: 'Toulouse, France',
      year: '2023',
      description:
        "Installation de convoyeurs modulaires pour chaîne d'assemblage automobile avec système de traçabilité.",
      imageUrl: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&h=600&fit=crop',
      imageAlt: 'Convoyeur automobile',
    },
    {
      id: '3',
      title: 'Système de tri automatique',
      category: 'Logistique',
      client: 'Entrepôt Logistique DEF',
      location: 'Marseille, France',
      year: '2024',
      description:
        'Solution complète de tri et acheminement automatique pour centre de distribution e-commerce.',
      imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
      imageAlt: 'Système de tri logistique',
    },
  ],
} as const;

type PortfolioProps = Partial<typeof DEFAULT_PORTFOLIO>;

export default function Portfolio(props: PortfolioProps) {
  const config = { ...DEFAULT_PORTFOLIO, ...props };
  const [activeFilter, setActiveFilter] = useState('Tous');

  const filteredProjects = config.projects.filter(
    project => activeFilter === 'Tous' || project.category === activeFilter
  );

  return (
    <section id="portfolio" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Filter className="w-5 h-5 text-muted-foreground mr-2" />
          {config.filterCategories.map((category, idx) => (
            <Button
              key={idx}
              variant={activeFilter === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter(category)}
              className="transition-all duration-200"
            >
              <span data-editable={`filterCategories[${idx}]`}>{category}</span>
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <Card
              key={project.id}
              className="group bg-card text-card-foreground hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  width={800}
                  height={600}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  data-editable-src={`projects[${idx}].imageUrl`}
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary text-primary-foreground">
                    <span data-editable={`projects[${idx}].category`}>{project.category}</span>
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  <span data-editable={`projects[${idx}].title`}>{project.title}</span>
                </h3>

                <p className="text-muted-foreground mb-4 line-clamp-3">
                  <span data-editable={`projects[${idx}].description`}>{project.description}</span>
                </p>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    <span data-editable={`projects[${idx}].client`}>{project.client}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span data-editable={`projects[${idx}].location`}>{project.location}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span data-editable={`projects[${idx}].year`}>{project.year}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              Aucun projet trouvé pour cette catégorie.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

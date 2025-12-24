'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Target, Eye, Award } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_ABOUT = {
  title: 'Notre Entreprise',
  subtitle: "Passion, expertise et innovation au service de l'industrie",
  story:
    "Fondée en 2009, notre entreprise s'est spécialisée dans la conception et la fabrication de convoyeurs industriels sur mesure. Née de la passion de nos fondateurs pour l'ingénierie mécanique et l'innovation industrielle, nous avons développé une expertise reconnue dans tous les secteurs d'activité.",
  mission:
    "Notre mission est d'optimiser les flux de production de nos clients en concevant des solutions de convoyage parfaitement adaptées à leurs besoins spécifiques.",
  vision:
    'Devenir la référence française en matière de solutions de convoyage industriel innovantes et durables.',
  values: [
    {
      title: 'Excellence',
      description: "Nous visons l'excellence dans chaque projet, de la conception à la livraison",
    },
    {
      title: 'Innovation',
      description: 'Nous intégrons les dernières technologies pour des solutions performantes',
    },
    {
      title: 'Fiabilité',
      description: 'Nos équipements sont conçus pour durer et garantir une productivité optimale',
    },
    {
      title: 'Proximité',
      description: 'Nous accompagnons nos clients avec un service personnalisé et réactif',
    },
  ],
  companyImageUrl:
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop',
  companyImageAlt: 'Atelier de fabrication moderne avec convoyeurs industriels',
  foundedYear: '2009',
  experienceYears: '15+',
  projectsCompleted: '500+',
  industriesCovered: 'Toutes industries',
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };

  return (
    <section id="about" className="bg-background text-foreground py-16 lg:py-24">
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

        {/* Main Content Grid */}
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-2 items-center mb-16">
          {/* Company Image */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={config.companyImageUrl}
                alt={config.companyImageAlt}
                data-editable-src="companyImageUrl"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Company Story */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="flex gap-4 text-sm font-medium">
              <Badge variant="secondary">
                <span data-editable="foundedYear">Fondée en {config.foundedYear}</span>
              </Badge>
              <Badge variant="secondary">
                <span data-editable="experienceYears">
                  {config.experienceYears} ans d'expérience
                </span>
              </Badge>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              <span data-editable="story">{config.story}</span>
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  <span data-editable="projectsCompleted">{config.projectsCompleted}</span>
                </div>
                <div className="text-sm text-muted-foreground">Projets réalisés</div>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  <span data-editable="industriesCovered">{config.industriesCovered}</span>
                </div>
                <div className="text-sm text-muted-foreground">Secteurs couverts</div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid gap-8 md:grid-cols-2 mb-16">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Target className="h-8 w-8" />
                <h3 className="text-2xl font-bold">Notre Mission</h3>
              </div>
              <p className="leading-relaxed">
                <span data-editable="mission">{config.mission}</span>
              </p>
            </CardContent>
          </Card>

          <Card className="bg-secondary text-secondary-foreground">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="h-8 w-8" />
                <h3 className="text-2xl font-bold">Notre Vision</h3>
              </div>
              <p className="leading-relaxed">
                <span data-editable="vision">{config.vision}</span>
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Values */}
        <div className="text-center mb-12">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">Nos Valeurs</h3>
          <p className="text-muted-foreground">
            Les principes qui guident notre action au quotidien
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {config.values.map((value, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h4 className="text-lg font-semibold mb-3">
                  <span data-editable={`values[${idx}].title`}>{value.title}</span>
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <span data-editable={`values[${idx}].description`}>{value.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

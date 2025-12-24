'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, Linkedin } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TEAM = {
  title: "Notre Équipe d'Experts",
  subtitle: 'Des professionnels passionnés au service de vos projets industriels',
  description:
    'Notre équipe pluridisciplinaire combine expertise technique et savoir-faire industriel pour concevoir et fabriquer vos solutions de convoyage sur mesure.',
  teamMembers: [
    {
      id: '1',
      name: 'Jean-Pierre Martin',
      role: "Ingénieur Bureau d'Études",
      department: 'Conception',
      bio: "15 ans d'expérience dans la conception de systèmes de convoyage pour l'industrie automobile et agroalimentaire.",
      imageUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      email: 'jp.martin@convoyeurs.fr',
      phone: '+33 1 23 45 67 89',
      linkedin: 'jean-pierre-martin',
      specialties: ['CAO 3D', 'Mécanique', 'Automatisation'],
    },
    {
      id: '2',
      name: 'Marie Dubois',
      role: 'Responsable Production',
      department: 'Fabrication',
      bio: 'Expert en fabrication métallique et assemblage de systèmes industriels complexes depuis plus de 12 ans.',
      imageUrl:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      email: 'm.dubois@convoyeurs.fr',
      phone: '+33 1 23 45 67 90',
      linkedin: 'marie-dubois-production',
      specialties: ['Soudure', 'Assemblage', 'Contrôle Qualité'],
    },
    {
      id: '3',
      name: 'Thomas Leroy',
      role: 'Technico-Commercial',
      department: 'Commercial',
      bio: "Spécialiste de l'analyse des besoins clients et du conseil technique pour les solutions de manutention industrielle.",
      imageUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      email: 't.leroy@convoyeurs.fr',
      phone: '+33 1 23 45 67 91',
      linkedin: 'thomas-leroy-commercial',
      specialties: ['Conseil Client', 'Chiffrage', 'Suivi Projet'],
    },
    {
      id: '4',
      name: 'Sophie Bernard',
      role: 'Ingénieur Automatisation',
      department: 'Électrotechnique',
      bio: "Experte en programmation d'automates et intégration de systèmes de contrôle pour convoyeurs intelligents.",
      imageUrl:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      email: 's.bernard@convoyeurs.fr',
      phone: '+33 1 23 45 67 92',
      linkedin: 'sophie-bernard-automation',
      specialties: ['Automates', 'Supervision', 'Maintenance'],
    },
  ],
} as const;

type TeamProps = Partial<typeof DEFAULT_TEAM>;

export default function Team(props: TeamProps) {
  const config = { ...DEFAULT_TEAM, ...props };

  return (
    <section id="team" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-6">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {config.teamMembers.map((member, idx) => (
            <Card
              key={member.id}
              className="bg-card text-card-foreground hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6">
                {/* Profile Image */}
                <div className="relative mb-6">
                  <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={member.imageUrl}
                      alt={member.name}
                      width={300}
                      height={300}
                      className="w-full h-full object-cover"
                      data-editable-src={`teamMembers[${idx}].imageUrl`}
                    />
                  </div>
                </div>

                {/* Member Info */}
                <div className="text-center mb-4">
                  <h3 className="text-xl font-semibold mb-2">
                    <span data-editable={`teamMembers[${idx}].name`}>{member.name}</span>
                  </h3>
                  <p className="text-primary font-medium mb-1">
                    <span data-editable={`teamMembers[${idx}].role`}>{member.role}</span>
                  </p>
                  <Badge variant="secondary" className="mb-3">
                    <span data-editable={`teamMembers[${idx}].department`}>
                      {member.department}
                    </span>
                  </Badge>
                </div>

                {/* Bio */}
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  <span data-editable={`teamMembers[${idx}].bio`}>{member.bio}</span>
                </p>

                {/* Specialties */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1 justify-center">
                    {member.specialties.map((specialty, specialtyIdx) => (
                      <Badge key={specialtyIdx} variant="outline" className="text-xs">
                        <span data-editable={`teamMembers[${idx}].specialties[${specialtyIdx}]`}>
                          {specialty}
                        </span>
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <Mail className="w-4 h-4" />
                    <span data-editable={`teamMembers[${idx}].email`}>{member.email}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <Phone className="w-4 h-4" />
                    <span data-editable={`teamMembers[${idx}].phone`}>{member.phone}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin className="w-4 h-4" />
                    <span data-editable={`teamMembers[${idx}].linkedin`}>{member.linkedin}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-primary/5 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4">Une équipe à votre écoute</h3>
            <p className="text-muted-foreground">
              Chaque projet est unique. Notre équipe pluridisciplinaire vous accompagne de l'analyse
              de vos besoins jusqu'à la mise en service de votre installation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

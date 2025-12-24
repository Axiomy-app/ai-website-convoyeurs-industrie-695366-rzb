'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Mail, Phone, MapPin, Linkedin, Facebook, FileText, Shield } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'ConveyTech Solutions',
  tagline: "Solutions de convoyage industriel sur mesure - De l'étude à la fabrication",
  description:
    "Spécialiste en conception et fabrication de convoyeurs industriels adaptés à tous secteurs d'activité.",

  // Contact Information
  email: 'contact@conveytech.fr',
  phone: '+33 1 23 45 67 89',
  address: 'Zone Industrielle, 12345 Ville, France',

  // Company Links
  companyLinks: [
    { label: 'À propos', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Réalisations', href: '/projects' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Mentions légales', href: '/legal' },
    { label: 'Politique de confidentialité', href: '/privacy' },
  ],

  // Social Links
  socialLinks: [
    { label: 'LinkedIn', href: 'https://linkedin.com/company/conveytech', icon: 'linkedin' },
    { label: 'Facebook', href: 'https://facebook.com/conveytech', icon: 'facebook' },
  ],

  // Certifications
  certifications: ['Certification ISO 9001', 'Norme CE'],

  copyrightText: '© 2024 ConveyTech Solutions. Tous droits réservés.',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    navigate(href);
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'facebook':
        return <Facebook className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <footer id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4">
              <span data-editable="companyName">{config.companyName}</span>
            </h3>
            <p className="text-muted-foreground mb-4 text-sm">
              <span data-editable="tagline">{config.tagline}</span>
            </p>
            <p className="text-muted-foreground mb-6 max-w-md">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span data-editable="email">{config.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span data-editable="phone">{config.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span data-editable="address">{config.address}</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">Entreprise</h4>
            <nav className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                  onClick={() => handleNavigation(link.href)}
                  data-editable-href={`companyLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </nav>

            {/* Certifications */}
            <div className="mt-6">
              <h5 className="font-medium mb-3 text-sm">Certifications</h5>
              <div className="space-y-2">
                {config.certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Shield className="h-3 w-3 text-primary" />
                    <span data-editable={`certifications[${idx}]`}>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Legal & Social */}
          <div>
            <h4 className="font-semibold mb-4">Légal</h4>
            <nav className="space-y-3 mb-6">
              {config.legalLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                  onClick={() => handleNavigation(link.href)}
                  data-editable-href={`legalLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <FileText className="h-3 w-3 mr-2" />
                  <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </nav>

            {/* Social Links */}
            <div>
              <h5 className="font-medium mb-3 text-sm">Suivez-nous</h5>
              <div className="flex gap-3">
                {config.socialLinks.map((social, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    size="sm"
                    className="h-9 w-9 p-0"
                    onClick={() => handleNavigation(social.href)}
                    data-editable-href={`socialLinks[${idx}].href`}
                    data-href={social.href}
                    aria-label={social.label}
                  >
                    {renderIcon(social.icon)}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Copyright */}
        <div className="text-center text-sm text-muted-foreground">
          <span data-editable="copyrightText">{config.copyrightText}</span>
        </div>
      </div>
    </footer>
  );
}

'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Clock, Car, Accessibility } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_MAP = {
  title: 'Nous Trouver',
  subtitle: 'Nos bureaux et ateliers sont situés en zone industrielle, facilement accessibles',
  address: "Zone Industrielle des Convoyeurs\n123 Avenue de l'Industrie\n69000 Lyon, France",
  phone: '+33 4 78 90 12 34',
  email: 'contact@convoyeurs-industriels.fr',
  accessibilityNote: 'Nos locaux sont accessibles aux personnes à mobilité réduite',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.8234567890123!2d4.8567890123456789!3d45.7567890123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDXCsDQ1JzI0LjQiTiA0wrA1MSczMC4wIkU!5e0!3m2!1sfr!2sfr!4v1234567890123!5m2!1sfr!2sfr',
  directionsHref: 'https://maps.google.com/directions',
  directionsText: "Obtenir l'itinéraire",
  businessHours: ['Lundi - Vendredi: 8h00 - 18h00', 'Samedi: 9h00 - 12h00', 'Dimanche: Fermé'],
  parkingInfo: 'Parking gratuit disponible sur site',
  publicTransport: 'Accessible en transport en commun - Ligne de bus 42',
} as const;

type MapProps = Partial<typeof DEFAULT_MAP>;

export default function Map(props: MapProps) {
  const config = { ...DEFAULT_MAP, ...props };
  const navigate = useSmartNavigation();

  const handleDirectionsClick = () => {
    navigate(config.directionsHref);
  };

  const handlePhoneClick = () => {
    window.location.href = `tel:${config.phone}`;
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${config.email}`;
  };

  return (
    <section id="map" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Map Embed */}
          <div className="order-2 lg:order-1">
            <Card className="bg-card text-card-foreground overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video w-full">
                  <iframe
                    src={config.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localisation de nos bureaux et ateliers"
                    className="rounded-lg"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="order-1 lg:order-2 space-y-6">
            {/* Address */}
            <Card className="bg-card text-card-foreground">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">Adresse</h3>
                    <address className="not-italic text-muted-foreground whitespace-pre-line">
                      <span data-editable="address">{config.address}</span>
                    </address>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Details */}
            <Card className="bg-card text-card-foreground">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-secondary text-secondary-foreground p-3 rounded-lg">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">Téléphone</p>
                    <button
                      onClick={handlePhoneClick}
                      className="text-primary hover:text-primary/80 transition-colors"
                      data-editable="phone"
                    >
                      {config.phone}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-secondary text-secondary-foreground p-3 rounded-lg">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <button
                      onClick={handleEmailClick}
                      className="text-primary hover:text-primary/80 transition-colors"
                      data-editable="email"
                    >
                      {config.email}
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Business Hours */}
            <Card className="bg-card text-card-foreground">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-3">Horaires d'ouverture</h3>
                    <ul className="space-y-1 text-muted-foreground">
                      {config.businessHours.map((hours, idx) => (
                        <li key={idx}>
                          <span data-editable={`businessHours[${idx}]`}>{hours}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Access Information */}
            <Card className="bg-muted text-muted-foreground">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Car className="h-5 w-5 mt-1 text-primary" />
                  <p className="text-sm">
                    <span data-editable="parkingInfo">{config.parkingInfo}</span>
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Accessibility className="h-5 w-5 mt-1 text-primary" />
                  <p className="text-sm">
                    <span data-editable="accessibilityNote">{config.accessibilityNote}</span>
                  </p>
                </div>

                <p className="text-sm">
                  <span data-editable="publicTransport">{config.publicTransport}</span>
                </p>
              </CardContent>
            </Card>

            {/* Directions Button */}
            <Button
              onClick={handleDirectionsClick}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              size="lg"
              data-editable-href="directionsHref"
              data-href={config.directionsHref}
            >
              <MapPin className="h-5 w-5 mr-2" />
              <span data-editable="directionsText">{config.directionsText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

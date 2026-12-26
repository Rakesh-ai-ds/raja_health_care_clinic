import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SeoHead } from "@/components/SeoHead";
import { FaqSection } from "@/components/FaqSection";
import { specialtiesBySlug } from "@/data/specialties";
import NotFound from "@/pages/not-found";

interface SpecialtyLandingProps {
  slugKey: keyof typeof specialtiesBySlug;
}

export default function SpecialtyLanding({ slugKey }: SpecialtyLandingProps) {
  const data = specialtiesBySlug[slugKey];
  if (!data) return <NotFound />;

  const therapySchema = {
    "@context": "https://schema.org",
    "@type": "MedicalTherapy",
    name: data.h1,
    description: data.metaDescription,
    url: `https://www.rajahealthcareclinic.com${data.slug}`,
    relevantSpecialty: {
      "@type": "MedicalSpecialty",
      name: "Physiotherapy",
    },
    provider: {
      "@type": "MedicalClinic",
      name: "Raja Health Care Clinic",
      url: "https://www.rajahealthcareclinic.com/",
      telephone: "+917695991173",
    },
  };

  return (
    <div className="min-h-screen pt-16">
      <SeoHead
        title={data.metaTitle}
        description={data.metaDescription}
        canonicalPath={data.slug}
        schema={therapySchema}
      />

      <section className="py-16 md:py-24 bg-gradient-to-br from-accent/30 to-background">
        <div className="max-w-4xl mx-auto px-6 md:px-8 space-y-5">
          <Badge variant="secondary" className="text-xs uppercase tracking-wider">
            {data.badge}
          </Badge>
          <h1 className="text-3xl md:text-5xl font-bold font-serif">{data.h1}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">{data.intro}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/book-appointment">
              <Button>
                Book Consultation
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <a href="tel:+917695991173">
              <Button variant="outline">
                <Phone className="mr-2 w-4 h-4" />
                +91 76959 91173
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-xl font-bold font-serif">Conditions &amp; Focus Areas</h2>
              <ul className="space-y-2.5">
                {data.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-xl font-bold font-serif">Our Clinical Approach</h2>
              <ul className="space-y-2.5">
                {data.protocols.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-4xl mx-auto px-6 md:px-8 mt-8 text-sm text-muted-foreground">
          Available at our{" "}
          <Link href="/physiotherapy-arisipalayam-salem">
            <span className="text-primary font-medium hover:underline cursor-pointer">
              Arisipalayam Head Branch (636009)
            </span>
          </Link>{" "}
          and{" "}
          <Link href="/physiotherapy-mullvadi-gate-salem">
            <span className="text-primary font-medium hover:underline cursor-pointer">
              Mullvadi Gate Branch (636001)
            </span>
          </Link>{" "}
          under{" "}
          <Link href="/about-dr-raja">
            <span className="text-primary font-medium hover:underline cursor-pointer">
              Dr. Raja, Chief Medical Officer
            </span>
          </Link>
          .
        </div>
      </section>

      <FaqSection title="Treatment FAQs" faqs={data.faqs} />
    </div>
  );
}

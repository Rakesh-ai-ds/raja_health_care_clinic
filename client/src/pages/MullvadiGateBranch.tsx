import { Link } from "wouter";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SeoHead } from "@/components/SeoHead";
import { FaqSection } from "@/components/FaqSection";
import type { FaqItem } from "@/data/clinicFaqs";

const mullvadiSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "Raja Health Care Clinic - Mullvadi Gate",
  url: "https://www.rajahealthcareclinic.com/physiotherapy-mullvadi-gate-salem",
  telephone: "+917695991173",
  openingHours: "Mo-Su 09:00-21:00",
  medicalSpecialty: ["Physiotherapy", "Neurology"],
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Near The Salem District Central Co-operative Bank, Rajiv Gandhi Statue, Mullvadi Gate",
    addressLocality: "Salem",
    addressRegion: "Tamil Nadu",
    postalCode: "636001",
    addressCountry: "IN",
  },
  areaServed: [
    "Mullvadi Gate",
    "Salem Collectorate",
    "Gugai",
    "Ammapet",
    "Four Roads",
    "Salem",
  ],
};

const mullvadiFaqs: FaqItem[] = [
  {
    question: "Where is the Mullvadi Gate branch of Raja Health Care Clinic located?",
    answer:
      "Our Mullvadi Gate branch is located near The Salem District Central Co-operative Bank and Rajiv Gandhi Statue, Mullvadi Gate, Salem, Tamil Nadu 636001.",
  },
  {
    question: "What treatments are available at the Mullvadi Gate clinic?",
    answer:
      "Led by Dr. Raja, our Mullvadi Gate center offers stroke rehabilitation, back and neck pain therapy, spine mobilization, sports injury rehab, and neuromuscular physiotherapy.",
  },
  {
    question: "How do I book an appointment at Mullvadi Gate?",
    answer:
      "Call or message +91 76959 91173 on WhatsApp, or use our online appointment form to confirm your consultation slot at Mullvadi Gate.",
  },
];

export default function MullvadiGateBranch() {
  return (
    <div className="min-h-screen pt-16">
      <SeoHead
        title="Physiotherapy Clinic in Mullvadi Gate, Salem (636001) | Raja Health Care Clinic"
        description="Visit Raja Health Care Clinic near The Salem District Central Co-operative Bank & Rajiv Gandhi Statue, Mullvadi Gate, Salem 636001. Stroke rehab, spine care & sports physio."
        canonicalPath="/physiotherapy-mullvadi-gate-salem"
        schema={mullvadiSchema}
      />

      <section className="py-16 md:py-24 bg-gradient-to-br from-accent/30 to-background">
        <div className="max-w-4xl mx-auto px-6 md:px-8 space-y-5">
          <h1 className="text-3xl md:text-5xl font-bold font-serif">
            Physiotherapy &amp; Neurological Rehab Clinic in Mullvadi Gate, Salem
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Conveniently located near{" "}
            <strong>The Salem District Central Co-operative Bank</strong> and the{" "}
            <strong>Rajiv Gandhi Statue</strong> at{" "}
            <strong>Mullvadi Gate (Salem 636001)</strong>,{" "}
            <strong>Raja Health Care Clinic</strong> provides specialized physiotherapy and pain
            management led by Chief Medical Officer <strong>Dr. Raja</strong>.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 md:px-8 space-y-10">
          <Card>
            <CardContent className="p-6 md:p-8 space-y-4">
              <h2 className="text-2xl font-bold font-serif">Mullvadi Gate Clinic Details</h2>
              <div className="space-y-3 text-muted-foreground">
                <p className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Address:</strong> Near The Salem District Central Co-operative Bank,
                    Rajiv Gandhi Statue, Mullvadi Gate, Salem, Tamil Nadu 636001
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>
                    <strong>Phone &amp; WhatsApp:</strong>{" "}
                    <a href="tel:+917695991173" className="text-primary font-semibold hover:underline">
                      +91 76959 91173
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>
                    <strong>Hours:</strong> Monday to Sunday, 9:00 AM – 9:00 PM
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/book-appointment">
                  <Button>
                    Book Mullvadi Gate Slot
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <a href="tel:+917695991173">
                  <Button variant="outline">Call +91 76959 91173</Button>
                </a>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold font-serif">
              Treatments Offered at Mullvadi Gate
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>
                <Link href="/stroke-rehabilitation-salem">
                  <span className="text-primary hover:underline cursor-pointer">
                    Stroke &amp; Paralysis Rehabilitation Physiotherapy
                  </span>
                </Link>
              </li>
              <li>Lower Back Pain, Sciatica &amp; Spine Mobilization</li>
              <li>Neck Pain &amp; Cervical Spondylosis Relief</li>
              <li>
                <Link href="/sports-injury-rehab-salem">
                  <span className="text-primary hover:underline cursor-pointer">
                    Sports Injury Recovery &amp; Post-Operative Orthopaedic Rehab
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/movement-disorders-physiotherapy-salem">
                  <span className="text-primary hover:underline cursor-pointer">
                    Movement Disorders
                  </span>
                </Link>{" "}
                &amp;{" "}
                <Link href="/neuromuscular-disorders-rehab-salem">
                  <span className="text-primary hover:underline cursor-pointer">
                    Neuromuscular Disorder Therapy
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <p className="text-sm text-muted-foreground">
            Looking for our Head Branch? Visit our{" "}
            <Link href="/physiotherapy-arisipalayam-salem">
              <span className="text-primary font-medium hover:underline cursor-pointer">
                Arisipalayam Branch (opposite Nalam Hospital, 4 Roads, Salem 636009)
              </span>
            </Link>
            .
          </p>
        </div>
      </section>

      <FaqSection title="Mullvadi Gate Branch FAQs" faqs={mullvadiFaqs} />
    </div>
  );
}

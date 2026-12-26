import { Link } from "wouter";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SeoHead } from "@/components/SeoHead";
import { FaqSection } from "@/components/FaqSection";
import type { FaqItem } from "@/data/clinicFaqs";

const arisipalayamSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "Raja Health Care Clinic - Arisipalayam",
  url: "https://www.rajahealthcareclinic.com/physiotherapy-arisipalayam-salem",
  telephone: "+917695991173",
  openingHours: "Mo-Su 09:00-21:00",
  medicalSpecialty: ["Physiotherapy", "Neurology"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Opposite Nalam Hospital, Arisipalayam, 4 Roads",
    addressLocality: "Salem",
    addressRegion: "Tamil Nadu",
    postalCode: "636009",
    addressCountry: "IN",
  },
  areaServed: [
    "Arisipalayam",
    "Four Roads",
    "Fairlands",
    "Hasthampatti",
    "Suramangalam",
    "Salem",
  ],
};

const arisipalayamFaqs: FaqItem[] = [
  {
    question: "Where is Raja Health Care Clinic in Arisipalayam located?",
    answer:
      "Our Arisipalayam Head Branch is located opposite Nalam Hospital, Arisipalayam, 4 Roads, Salem, Tamil Nadu 636009.",
  },
  {
    question: "What are the consultation hours at the Arisipalayam branch?",
    answer:
      "Clinic consultations run Monday through Sunday from 9:00 AM to 9:00 PM, with home-visit appointments also available. Call +91 76959 91173 to book.",
  },
  {
    question: "Which neighborhoods are close to the Arisipalayam clinic?",
    answer:
      "Our Arisipalayam / 4 Roads clinic is easily accessible from Arisipalayam, Four Roads, Fairlands, Hasthampatti, Suramangalam, and Salem Junction.",
  },
];

export default function ArisipalayamBranch() {
  return (
    <div className="min-h-screen pt-16">
      <SeoHead
        title="Physiotherapy Clinic in Arisipalayam, Salem (636009) | Raja Health Care Clinic"
        description="Visit Raja Health Care Clinic opposite Nalam Hospital, Arisipalayam, 4 Roads, Salem 636009. Expert physiotherapy & neuro-rehab led by Dr. Raja."
        canonicalPath="/physiotherapy-arisipalayam-salem"
        schema={arisipalayamSchema}
      />

      <section className="py-16 md:py-24 bg-gradient-to-br from-accent/30 to-background">
        <div className="max-w-4xl mx-auto px-6 md:px-8 space-y-5">
          <h1 className="text-3xl md:text-5xl font-bold font-serif">
            Physiotherapy &amp; Rehabilitation Center in Arisipalayam, Salem
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Located <strong>opposite Nalam Hospital at Arisipalayam, 4 Roads (Salem 636009)</strong>,{" "}
            <strong>Raja Health Care Clinic</strong> delivers personalized, evidence-based
            physiotherapy and neurological rehabilitation led by Chief Medical Officer{" "}
            <strong>Dr. Raja</strong>.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 md:px-8 space-y-10">
          <Card>
            <CardContent className="p-6 md:p-8 space-y-4">
              <h2 className="text-2xl font-bold font-serif">Arisipalayam Head Branch Details</h2>
              <div className="space-y-3 text-muted-foreground">
                <p className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Address:</strong> Opposite Nalam Hospital, Arisipalayam, 4 Roads,
                    Salem, Tamil Nadu 636009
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
                    Book Arisipalayam Slot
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
              Specialized Care Available at Arisipalayam
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>
                <Link href="/stroke-rehabilitation-salem">
                  <span className="text-primary hover:underline cursor-pointer">
                    Neurological &amp; Post-Stroke Mobility Rehabilitation
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/sports-injury-rehab-salem">
                  <span className="text-primary hover:underline cursor-pointer">
                    Sports Injury Physiotherapy &amp; Joint Strengthening
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/movement-disorders-physiotherapy-salem">
                  <span className="text-primary hover:underline cursor-pointer">
                    Movement Disorders &amp; Balance Training
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/neuromuscular-disorders-rehab-salem">
                  <span className="text-primary hover:underline cursor-pointer">
                    Neuromuscular Rehabilitation &amp; Pain Management
                  </span>
                </Link>
              </li>
              <li>Home Visit Physiotherapy for Nearby Salem Neighborhoods</li>
            </ul>
          </div>

          <p className="text-sm text-muted-foreground">
            Looking for our central Salem branch? Visit our{" "}
            <Link href="/physiotherapy-mullvadi-gate-salem">
              <span className="text-primary font-medium hover:underline cursor-pointer">
                Mullvadi Gate Branch (near Rajiv Gandhi Statue, Salem 636001)
              </span>
            </Link>
            .
          </p>
        </div>
      </section>

      <FaqSection title="Arisipalayam Branch FAQs" faqs={arisipalayamFaqs} />
    </div>
  );
}

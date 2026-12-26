import { Link } from "wouter";
import { ArrowRight, Award, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SeoHead } from "@/components/SeoHead";

const physicianSchema = {
  "@context": "https://schema.org",
  "@type": "Physician",
  "@id": "https://www.rajahealthcareclinic.com/#dr-raja",
  name: "Dr. Raja",
  jobTitle: "Chief Medical Officer & Clinical Director",
  medicalSpecialty: ["Physiotherapy", "Neurology"],
  description:
    "Chief Medical Officer at Raja Health Care Clinic in Salem with over 5 years of clinical physiotherapy experience specializing in stroke rehabilitation, sports injuries, movement disorders, and neuromuscular disorders.",
  knowsAbout: [
    "Stroke Rehabilitation",
    "Sports Injury Physiotherapy",
    "Movement Disorders Rehabilitation",
    "Neuromuscular Disorders Physiotherapy",
    "Spine Mobilization",
    "Pain Management",
  ],
  worksFor: {
    "@type": "MedicalClinic",
    name: "Raja Health Care Clinic",
    url: "https://www.rajahealthcareclinic.com/",
    telephone: "+917695991173",
  },
};

const expertiseCards = [
  {
    title: "Stroke Rehabilitation",
    href: "/stroke-rehabilitation-salem",
    description:
      "Restoring gait, balance, upper-limb motor function, and daily independence through structured neuro-facilitation therapy.",
  },
  {
    title: "Sports Injuries",
    href: "/sports-injury-rehab-salem",
    description:
      "Targeted ligament, muscle, and joint rehabilitation with safe return-to-sport strength and conditioning.",
  },
  {
    title: "Movement Disorders",
    href: "/movement-disorders-physiotherapy-salem",
    description:
      "Postural stability, coordination drills, rigidity relief, and fall-prevention programs.",
  },
  {
    title: "Neuromuscular Disorders",
    href: "/neuromuscular-disorders-rehab-salem",
    description:
      "Energy-conserving strength training, joint protection, and functional mobility care.",
  },
];

export default function AboutDrRaja() {
  return (
    <div className="min-h-screen pt-16">
      <SeoHead
        title="About Dr. Raja | Chief Medical Officer – Raja Health Care Clinic Salem"
        description="Meet Dr. Raja, Chief Medical Officer & Clinical Director at Raja Health Care Clinic in Salem with 5+ years of expertise in stroke, sports injuries, movement & neuromuscular disorders."
        canonicalPath="/about-dr-raja"
        schema={physicianSchema}
      />

      <section className="py-16 md:py-24 bg-gradient-to-br from-accent/30 to-background">
        <div className="max-w-4xl mx-auto px-6 md:px-8 space-y-5">
          <Badge variant="secondary" className="text-xs uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 mr-1.5" />
            Distinguished Specialist · Chief Medical Officer
          </Badge>
          <h1 className="text-3xl md:text-5xl font-bold font-serif">
            About Dr. Raja — Clinical Director at Raja Health Care Clinic, Salem
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            <strong>Dr. Raja</strong> is the driving force and Clinical Director behind{" "}
            <strong>Raja Health Care Clinic</strong>, a multi-speciality physiotherapy and
            neurological rehabilitation center in Salem founded on the principle that everyone
            deserves an active, pain-free life. With over 5 years of dedicated clinical experience in
            physiotherapy, he has helped patients across Salem recover mobility, strength, and daily
            independence.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 md:px-8 space-y-12">
          <blockquote className="border-l-4 border-primary pl-6 py-4 bg-muted/40 rounded-r-lg italic text-foreground/90">
            &ldquo;At Raja Health Care Clinic, we believe in a holistic approach to your health and
            well-being. Our team of dedicated physiotherapists is committed to helping you overcome
            pain, recover from injury, and achieve your maximum physical potential through
            personalized and evidence-based treatment plans.&rdquo;
            <footer className="mt-3 font-semibold not-italic text-sm text-primary">
              — Dr. Raja, Chief Medical Officer
            </footer>
          </blockquote>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold font-serif">
              Core Areas of Clinical Expertise
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {expertiseCards.map((item) => (
                <Card key={item.href} className="hover:border-primary/60 transition-colors">
                  <CardContent className="p-6 space-y-3">
                    <h3 className="font-bold text-lg">
                      <Link href={item.href}>
                        <span className="hover:text-primary transition-colors cursor-pointer">
                          {item.title}
                        </span>
                      </Link>
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                    <Link href={item.href}>
                      <span className="inline-flex items-center text-sm font-medium text-primary hover:underline cursor-pointer">
                        Explore {item.title}
                        <ArrowRight className="ml-1.5 w-4 h-4" />
                      </span>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6 md:p-8 space-y-4">
              <h2 className="text-2xl font-bold font-serif">
                Schedule a Consultation with Dr. Raja
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Consultations are available Monday to Sunday (9:00 AM – 9:00 PM) at both our{" "}
                <Link href="/physiotherapy-arisipalayam-salem">
                  <span className="text-primary font-medium hover:underline cursor-pointer">
                    Arisipalayam (Head Branch)
                  </span>
                </Link>{" "}
                and{" "}
                <Link href="/physiotherapy-mullvadi-gate-salem">
                  <span className="text-primary font-medium hover:underline cursor-pointer">
                    Mullvadi Gate
                  </span>
                </Link>{" "}
                branches in Salem, as well as via home-visit physiotherapy.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/book-appointment">
                  <Button>
                    Book Appointment
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <a href="tel:+917695991173">
                  <Button variant="outline">
                    <Phone className="mr-2 w-4 h-4" />
                    +91 76959 91173
                  </Button>
                </a>
                <Link href="/physiotherapy-arisipalayam-salem">
                  <Button variant="ghost">
                    <MapPin className="mr-2 w-4 h-4" />
                    View Salem Branches
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

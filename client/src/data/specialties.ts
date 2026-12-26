import type { FaqItem } from "@/data/clinicFaqs";

export interface SpecialtyConfig {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  h1: string;
  intro: string;
  highlights: string[];
  protocols: string[];
  faqs: FaqItem[];
}

export const specialtiesBySlug: Record<string, SpecialtyConfig> = {
  "stroke-rehabilitation-salem": {
    slug: "/stroke-rehabilitation-salem",
    metaTitle: "Stroke Rehabilitation Physiotherapy in Salem | Raja Health Care Clinic",
    metaDescription:
      "Specialized post-stroke rehabilitation physiotherapy in Salem led by Dr. Raja. Restore walking balance, limb movement, and daily independence at Mullvadi Gate & Arisipalayam.",
    badge: "Neurological Rehabilitation",
    h1: "Stroke Rehabilitation Physiotherapy in Salem",
    intro:
      "Early, structured physiotherapy is essential for regaining mobility and independence after a stroke. Led by Chief Medical Officer Dr. Raja, Raja Health Care Clinic provides personalized neuro-rehabilitation across our Arisipalayam and Mullvadi Gate branches as well as home visits in Salem.",
    highlights: [
      "Hemiplegia & paralysis gait training",
      "Upper-limb & hand motor recovery drills",
      "Balance, sitting-to-standing & transfer training",
      "Spasticity management & joint range-of-motion care",
    ],
    protocols: [
      "Comprehensive neurological & functional baseline assessment",
      "Task-oriented motor relearning and neuro-facilitation",
      "Progressive balance and assisted walking re-education",
      "Caregiver guidance and safe home-exercise programming",
    ],
    faqs: [
      {
        question: "How soon after a stroke should physiotherapy begin?",
        answer:
          "Once the patient is medically stable, early rehabilitation is recommended as soon as possible to maximize neuroplasticity and prevent joint stiffness.",
      },
      {
        question: "Do you offer home-visit stroke physiotherapy in Salem?",
        answer:
          "Yes. For patients who cannot travel easily, our therapists provide home-visit stroke rehabilitation across Salem. Call +91 76959 91173 to arrange a visit.",
      },
    ],
  },
  "sports-injury-rehab-salem": {
    slug: "/sports-injury-rehab-salem",
    metaTitle: "Sports Injury Physiotherapy & Rehab in Salem | Raja Health Care Clinic",
    metaDescription:
      "Expert sports injury physiotherapy in Salem for ACL tears, ankle sprains, rotator cuff & muscle injuries. Evidence-based recovery led by Dr. Raja.",
    badge: "Orthopaedic & Sports Rehab",
    h1: "Sports Injury Physiotherapy & Rehabilitation in Salem",
    intro:
      "Whether you are recovering from a ligament sprain, muscle tear, knee injury, or post-surgical reconstruction, Dr. Raja and our physiotherapy team design targeted return-to-sport rehabilitation programs in Salem.",
    highlights: [
      "ACL, meniscus & knee ligament rehabilitation",
      "Ankle sprains, Achilles & plantar fasciitis care",
      "Shoulder impingement, rotator cuff & tennis elbow therapy",
      "Muscle strain recovery & injury-prevention conditioning",
    ],
    protocols: [
      "Acute pain and swelling control with targeted electrotherapy",
      "Manual joint mobilization and soft-tissue release",
      "Progressive eccentric and sport-specific strength training",
      "Agility, proprioception, and safe return-to-play testing",
    ],
    faqs: [
      {
        question: "Do you treat post-ACL surgery rehabilitation in Salem?",
        answer:
          "Yes. We guide patients through each phase of post-ACL and post-arthroscopy recovery, from early range of motion to full strength and agility.",
      },
      {
        question: "Can non-athletes visit for knee or shoulder pain?",
        answer:
          "Absolutely. Our orthopaedic and sports physiotherapy protocols help anyone dealing with joint pain, tendonitis, or muscle strains.",
      },
    ],
  },
  "movement-disorders-physiotherapy-salem": {
    slug: "/movement-disorders-physiotherapy-salem",
    metaTitle: "Movement Disorders Physiotherapy in Salem | Raja Health Care Clinic",
    metaDescription:
      "Specialized physiotherapy for Parkinson's, balance disorders, tremor & gait instability in Salem. Personalized neuro-rehab led by Dr. Raja.",
    badge: "Neuro & Balance Care",
    h1: "Movement Disorders Physiotherapy in Salem",
    intro:
      "Movement disorders such as Parkinsonism, ataxia, dystonia, and age-related balance impairments affect confidence and daily safety. Raja Health Care Clinic provides structured gait, posture, and coordination physiotherapy in Salem.",
    highlights: [
      "Parkinson's gait cueing & freezing-of-gait training",
      "Postural alignment & core stability exercises",
      "Coordination, dual-task & fine-motor drills",
      "Fall-prevention & vestibular balance rehabilitation",
    ],
    protocols: [
      "Gait speed, stride length, and fall-risk evaluation",
      "Amplitude-based movement and rhythmic cueing therapy",
      "Rigidity stretching and thoracic mobility exercises",
      "Home safety and assistive-device guidance",
    ],
    faqs: [
      {
        question: "How does physiotherapy help with Parkinson's or balance disorders?",
        answer:
          "Regular, targeted physiotherapy improves stride length, posture, turning stability, and confidence while reducing the risk of falls.",
      },
      {
        question: "Which branch should I visit for movement disorder therapy?",
        answer:
          "Both our Arisipalayam (636009) and Mullvadi Gate (636001) branches offer movement disorder rehabilitation. Call +91 76959 91173 to book.",
      },
    ],
  },
  "neuromuscular-disorders-rehab-salem": {
    slug: "/neuromuscular-disorders-rehab-salem",
    metaTitle: "Neuromuscular Disorders Physiotherapy in Salem | Raja Health Care Clinic",
    metaDescription:
      "Evidence-based neuromuscular physiotherapy in Salem for peripheral neuropathy, Bell's palsy, muscular weakness & nerve recovery led by Dr. Raja.",
    badge: "Nerve & Muscle Rehabilitation",
    h1: "Neuromuscular Disorders Rehabilitation in Salem",
    intro:
      "Neuromuscular conditions such as peripheral neuropathy, Guillain-Barré syndrome recovery, Bell's palsy, and muscular weakness require careful, fatigue-aware rehabilitation. At Raja Health Care Clinic in Salem, Dr. Raja tailors every session to protect joints and rebuild functional strength.",
    highlights: [
      "Peripheral neuropathy balance & sensory retraining",
      "Facial palsy (Bell's palsy) muscle stimulation & exercises",
      "Post-GBS & nerve-injury functional strengthening",
      "Energy-conserving mobility & contracture prevention",
    ],
    protocols: [
      "Detailed manual muscle testing and nerve-mobility screening",
      "Controlled electrotherapy and neuromuscular electrical stimulation",
      "Sub-maximal, fatigue-monitored strengthening routines",
      "Long-term functional independence and orthotic guidance",
    ],
    faqs: [
      {
        question: "Is physiotherapy helpful for nerve weakness and Bell's palsy?",
        answer:
          "Yes. Guided neuromuscular re-education and targeted stimulation help preserve muscle tone and support coordinated nerve recovery.",
      },
      {
        question: "How are sessions paced to avoid over-fatigue?",
        answer:
          "Dr. Raja designs energy-conserving, progressive plans tailored to each patient's tolerance and recovery stage.",
      },
    ],
  },
};

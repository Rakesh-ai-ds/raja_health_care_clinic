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
  "back-pain-treatment-salem": {
    slug: "/back-pain-treatment-salem",
    metaTitle: "Back Pain & Sciatica Treatment in Salem | Raja Health Care Clinic",
    metaDescription:
      "Non-surgical lower back pain, sciatica, and lumbar spondylosis physiotherapy in Salem by Dr. Raja at Arisipalayam & Mullvadi Gate.",
    badge: "Spine & Pain Relief",
    h1: "Back Pain & Sciatica Physiotherapy in Salem",
    intro:
      "Chronic lower back pain, lumbar spondylosis, and radiating sciatica nerve pain can limit walking, sitting, and sleep. At Raja Health Care Clinic in Salem, Dr. Raja combines manual spine mobilization, targeted decompression exercises, and electrotherapy for lasting relief.",
    highlights: [
      "Lower back pain & lumbar spondylosis care",
      "Sciatica nerve-root pain & leg numbness relief",
      "Core stabilization & posture correction",
      "Non-surgical disc & facet joint physiotherapy",
    ],
    protocols: [
      "Postural, neurological & lumbar mobility screening",
      "Gentle manual therapy and spine mobilization",
      "IFT / TENS / Ultrasound pain-relief modalities",
      "Progressive core and back-extensor strengthening",
    ],
    faqs: [
      {
        question: "Can physiotherapy relieve lower back pain and sciatica without surgery?",
        answer:
          "Yes. Most mechanical back pain and sciatica cases respond well to structured spine mobilization, nerve-gliding exercises, and core strengthening.",
      },
      {
        question: "Where can I visit for back pain treatment in Salem?",
        answer:
          "Visit our Arisipalayam Head Branch (636009) or Mullvadi Gate Branch (636001). Call +91 76959 91173 to book.",
      },
    ],
  },
  "neck-pain-cervical-spondylosis-salem": {
    slug: "/neck-pain-cervical-spondylosis-salem",
    metaTitle: "Neck Pain & Cervical Spondylosis Physiotherapy in Salem | Raja Health Care",
    metaDescription:
      "Expert neck pain, cervical spondylosis, and stiff neck physiotherapy in Salem. Posture correction & manual therapy by Dr. Raja.",
    badge: "Cervical & Upper Spine",
    h1: "Neck Pain & Cervical Spondylosis Treatment in Salem",
    intro:
      "Desk posture, cervical disc wear, and pinched nerves often cause neck stiffness, headaches, and radiating arm pain. Raja Health Care Clinic in Salem provides safe, evidence-based cervical physiotherapy led by Dr. Raja.",
    highlights: [
      "Cervical spondylosis & neck stiffness relief",
      "Radiating arm/shoulder pain & tingling management",
      "Cervicogenic headache & upper-trapezius release",
      "Ergonomic workstation & sleeping posture guidance",
    ],
    protocols: [
      "Cervical range-of-motion and nerve-tension assessment",
      "Manual cervical mobilization and myofascial release",
      "Deep neck-flexor and scapular stabilization drills",
      "Targeted electrotherapy for acute muscle spasm",
    ],
    faqs: [
      {
        question: "Is neck mobilization safe for cervical spondylosis?",
        answer:
          "Yes, when performed after clinical screening by an experienced physiotherapist like Dr. Raja, gentle mobilization relieves stiffness safely.",
      },
      {
        question: "How many sessions are typically needed for neck pain?",
        answer:
          "Acute neck stiffness often improves within 5–7 sessions, while chronic cervical spondylosis benefits from a structured 2–3 week program.",
      },
    ],
  },
  "spine-mobilization-slip-disc-salem": {
    slug: "/spine-mobilization-slip-disc-salem",
    metaTitle: "Spine Mobilization & Slip Disc Care in Salem | Raja Health Care Clinic",
    metaDescription:
      "Specialized spine mobilization and slip disc (disc prolapse) physiotherapy in Salem. Safe, non-invasive care at Mullvadi Gate & Arisipalayam.",
    badge: "Spine Mobilization",
    h1: "Spine Mobilization & Slip Disc Physiotherapy in Salem",
    intro:
      "A herniated or bulging disc (slip disc) can cause severe back or neck pain and nerve compression. Raja Health Care Clinic offers controlled spine mobilization, McKenzie-style directional exercises, and core stability training in Salem.",
    highlights: [
      "Lumbar & cervical slip disc rehabilitation",
      "Segmental spine mobilization for stiff joints",
      "Nerve-root decompression & directional preference therapy",
      "Long-term spine protection & lifting mechanics",
    ],
    protocols: [
      "MRI / clinical correlation & directional preference testing",
      "Gentle graded spinal mobilization without forceful cracking",
      "Pain-modulating electrotherapy and traction support",
      "Guided return to bending, walking, and daily work",
    ],
    faqs: [
      {
        question: "Should I bring my MRI report for slip disc treatment?",
        answer:
          "Yes, bringing your MRI or X-ray helps Dr. Raja tailor your spinal mobilization and exercise plan safely.",
      },
      {
        question: "Can slip disc pain improve without surgery?",
        answer:
          "In many cases, conservative physiotherapy significantly reduces disc-related nerve irritation and restores normal movement.",
      },
    ],
  },
  "home-visit-physiotherapy-salem": {
    slug: "/home-visit-physiotherapy-salem",
    metaTitle: "Home Visit Physiotherapy in Salem | Raja Health Care Clinic",
    metaDescription:
      "Book trusted home visit physiotherapy in Salem for stroke recovery, post-surgery rehab, elderly mobility, and severe back pain. Call +91 76959 91173.",
    badge: "Home Care Across Salem",
    h1: "Home Visit Physiotherapy in Salem",
    intro:
      "For stroke survivors, post-operative patients, senior citizens, or patients in severe pain, traveling to a clinic can be difficult. Raja Health Care Clinic brings clinic-grade physiotherapy directly to your home across Salem.",
    highlights: [
      "Post-stroke & paralysis home rehabilitation",
      "Post-knee/hip replacement & fracture home recovery",
      "Elderly balance, walking & fall-prevention training",
      "Coverage across Arisipalayam, Mullvadi Gate, Fairlands, Hasthampatti & Ammapet",
    ],
    protocols: [
      "In-home clinical assessment supervised by Dr. Raja's team",
      "Portable electrotherapy (IFT / TENS / Ultrasound) when needed",
      "Bed-mobility, transfer, and assisted walking training",
      "Family & caregiver education for daily exercises",
    ],
    faqs: [
      {
        question: "Which areas in Salem do you cover for home visit physiotherapy?",
        answer:
          "We cover Arisipalayam, Mullvadi Gate, Four Roads, Fairlands, Hasthampatti, Ammapet, Suramangalam, Gugai, and nearby Salem neighborhoods.",
      },
      {
        question: "How do I book a home visit physiotherapist in Salem?",
        answer:
          "Call or WhatsApp +91 76959 91173 to schedule a convenient home-visit slot.",
      },
    ],
  },
};

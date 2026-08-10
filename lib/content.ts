/**
 * SITE CONTENT — single source of truth.
 *
 * Everything the site owner needs to change lives here. No JSX editing required.
 *
 * Voice: first person (Andres is a solo practitioner) — "I / me / my", not
 * "we / our". Copy avoids the em dash (—) by request; use commas or full stops.
 *
 * The booking link and map are driven by environment variables (see
 * `.env.example`): NEXT_PUBLIC_BOOKING_URL, NEXT_PUBLIC_MAP_QUERY.
 */

export type Service = {
  name: string;
  description: string;
  duration: string;
  price: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type FaqGroup = {
  title: string;
  items: Faq[];
};

export const site = {
  /** Business / practice name shown in the nav and footer. */
  businessName: "Andres Remedial",
  /** Therapist's name, as shown under the About bio. */
  therapistName: "Andres Jackson",
  /** Role line shown under the name. */
  credential: "Remedial Massage Therapist",
  /** Short tagline used in the document title. */
  tagline: "Remedial Massage in Mornington",
  /**
   * Used for absolute URLs in metadata, sitemap and structured data.
   * Confirmed live: the apex 308-redirects to this www host, so this is the
   * canonical origin. Changing it moves every canonical, sitemap URL and
   * schema.org `url` on the site.
   */
  url: "https://www.andresremedial.com.au",
  /** Contact details (phone verified from Google listing). */
  phone: "0493 828 268",
  phoneHref: "tel:+61493828268",
  email: "remedial.andres@gmail.com",
  /** Clinic address — verified from Google listing. */
  address: {
    venue: "The Chiro Collective",
    street: "2/33 Dava Dr",
    suburb: "Mornington",
    state: "VIC",
    postcode: "3931",
    country: "Australia",
  },
  /** Geo coordinates of the clinic (verified from Google listing). */
  geo: { lat: -38.2404, lng: 145.0321 },
  /** ABN for the footer. Leave "" to hide the line. */
  abn: "ABN 57797356052",
  /** Social links. Leave a value empty ("") to hide that icon. */
  socials: {
    instagram: "https://www.instagram.com/andres.remedial",
    facebook: "", // none provided — leave "" to hide
  },
  /** Opening hours as shown on the page. See `machineHours` for the schema. */
  hours: [
    { day: "Wednesday", time: "9:20am – 12:30pm, 3:00pm – 8:20pm" },
    { day: "Alternate Saturdays", time: "By appointment only" },
    { day: "Mon, Tue, Thu, Fri, Sun", time: "Closed" },
  ] as const,
  hoursNote: "Additional appointments may be available on request.",
};

/**
 * The same opening hours in the 24-hour form schema.org needs, feeding
 * openingHoursSpecification in JsonLd.tsx. Kept beside `site.hours` because
 * the two must agree: this used to be hand-copied into JsonLd.tsx, where it
 * could drift silently.
 *
 * Wednesday runs in two blocks (morning, then afternoon/evening). Saturdays
 * are alternate and by arrangement, so they carry a note rather than being
 * dropped — omitting them entirely made Google's hours panel read
 * Wednesday-only.
 */
/**
 * When each page's copy last actually changed, for sitemap.xml.
 *
 * UPDATE THE RELEVANT DATE when you edit that page's wording. Leaving it stale
 * is better than the old `new Date()`, which claimed every page changed on
 * every deploy. Format is YYYY-MM-DD.
 */
export const contentUpdated = {
  home: new Date("2026-08-09"),
  services: new Date("2026-08-09"),
  about: new Date("2026-08-09"),
};

export type MachineHours = {
  dayOfWeek: string;
  /** 24-hour "HH:MM". */
  opens: string;
  closes: string;
  /** Optional qualifier, e.g. for hours that aren't every week. */
  note?: string;
};

export const machineHours: MachineHours[] = [
  { dayOfWeek: "Wednesday", opens: "09:20", closes: "12:30" },
  { dayOfWeek: "Wednesday", opens: "15:00", closes: "20:20" },
  {
    dayOfWeek: "Saturday",
    opens: "09:00",
    closes: "17:00",
    note: "Alternate Saturdays, by appointment only.",
  },
];

/**
 * AWAY NOTICE — shown site-wide (a strip in the header) and above the booking
 * calendar while Andres is on leave.
 *
 * Dates are ISO (YYYY-MM-DD) and read in Melbourne time. `until` is the FIRST
 * DAY BACK, so the notice takes itself down at the start of that day with no
 * redeploy needed. Nothing else has to be edited to turn it off.
 *
 * To end a break early: set `until` to today's date.
 * To reuse it for the next break: change the two dates and the four strings.
 *
 * The banner has a short and a long version so it never wraps to two lines on
 * a phone, which would push the header down over the page headings.
 */
export const awayNotice = {
  from: "2026-08-07",
  /** First day back in the clinic (a Wednesday, his usual day). */
  until: "2026-09-23",
  /** Header strip, below the sm breakpoint. Keep this very short. */
  bannerShort: "Away until Wed 23 Sept. Bookings open.",
  /** Header strip, sm and up. */
  bannerLong:
    "I'm away until Wednesday 23 September. Online bookings are open for appointments from then.",
  /** Card above the booking calendar. */
  heading: "I'm away until Wednesday 23 September.",
  body:
    "You can still book below. The calendar is open for appointments from Wednesday 23 September onward, so feel free to lock in a time now. If you have a question before then, send me an email and I'll reply as soon as I can.",
};

export const hero = {
  eyebrow: "Mornington · Mornington Peninsula",
  /** Headline is split so the accent word can be styled separately. */
  headlineLead: "Hands-on relief for",
  headlineAccent: "bodies that work hard.",
  subhead:
    "Targeted remedial massage to reduce pain, support recovery from injury, and help you move through life with more freedom, just minutes from the Mornington foreshore.",
  primaryCta: "Book an appointment",
  secondaryCta: "See treatments",
  /**
   * Trust badges under the hero — verified facts only. The Google rating is
   * NOT listed here: it's read live and prepended by the Hero component, so a
   * change in the real rating can't leave a stale number on the page.
   */
  badges: ["Easy online booking", "Mornington Peninsula"],
};

export const servicesIntro = {
  eyebrow: "Treatment",
  heading: "Personalised, hands-on care tailored to your needs.",
  intro:
    "Every session is assessment-led and tailored to you, combining hands-on treatment with targeted strategies to reduce pain, improve movement, and help you get back to doing what you love.",
  pricingNote:
    "Indicative pricing below. Your private health rebate brings the out-of-pocket cost down.",
};

export const services: Service[] = [
  {
    name: "Remedial Treatment",
    description:
      "A tailored, treatment-focused session designed to assess, treat, and address the underlying causes of pain, stiffness, and movement restrictions, helping you recover, move more freely, and feel your best.",
    duration: "60 min",
    price: "$147",
  },
];

export const about = {
  eyebrow: "About",
  heading: "Treatment that listens before it works.",
  paragraphs: [
    "I'm Andres, a remedial massage therapist based on the Mornington Peninsula. My approach is built around understanding the bigger picture, not just where it hurts, but why it hurts.",
    "With a background in physiotherapy and high-performance sport, shaped by years competing at national and international level in tennis, I focus on how the whole body moves, not just the sore spot.",
    "Every session begins with a proper assessment: how you move, what aggravates things, and what you want to get back to. From there, treatment is tailored to your body, your goals, and your lifestyle.",
    "My focus is simple: helping you reduce pain, move more freely, and get back to doing what you love.",
  ],
  /** Experience highlight (first person, drawn from the biography). */
  experience:
    "I work with everyone from professional and semi-professional to recreational athletes, active adults, and people managing persistent pain or recovering from injury.",
  credentials: [
    "Bachelor of Physiotherapy (Honours), Chile",
    "Cert IV & Diploma of Remedial Massage, Australia",
    "Member, Massage & Myotherapy Australia",
    "Provider for all major private health funds",
  ],
  /** Philosophy pull-quote (from the biography). */
  quote:
    "If we can walk confidently and hold our head high without being distracted by pain or discomfort, we can see a clearer vision of our path and how to get there.",
};

/**
 * Full biography for the /about page. Andres's own story, first person,
 * em dashes removed. Credentials and the quote are reused from `about`.
 */
export const bio = {
  eyebrow: "About me",
  heading: "From competitive sport to remedial therapy.",
  lead:
    "I'm Andres, a remedial massage therapist with a strong background in physiotherapy and high-performance sport. My work is focused on helping active individuals, athletes, and people recovering from injury move better, stay mobile, and keep doing the activities they enjoy, whether that's sport, work, or everyday life.",
  sections: [
    {
      heading: "Where it started",
      body: [
        "My passion for movement and recovery was shaped early, through my own journey as a competitive tennis player. Growing up in Chile, I competed at a national and international level, reaching No. 1 Under-18 in Chile and No. 23 nationally.",
        "Through those years I worked closely with physiotherapists and performance professionals, and saw firsthand how good rehabilitation, recovery, and movement education support long-term performance and wellbeing. That experience is what led me to physiotherapy.",
      ],
    },
    {
      heading: "A foundation in physiotherapy",
      body: [
        "I completed a Bachelor of Physiotherapy (Honours) in Chile, working in the musculoskeletal field to design and deliver rehabilitation programs for people of all ages and activity levels. My approach has always been hands-on, practical, and centred on understanding both the physical and psychological demands placed on the body, not only in sport but in daily life.",
        "Over the years I've worked with a wide range of clients, from professional and semi-professional athletes, including people in AFL, AFLW, and A-League (Women's) environments, to recreational athletes, active adults, and people managing persistent pain or recovering from injury. That breadth lets me tailor treatment to each person's goals, lifestyle, and capacity.",
      ],
    },
    {
      heading: "Building a practice in Australia",
      body: [
        "After immigrating to Australia in 2018, I chose Melbourne as my home, drawn by its strong sporting culture and its connection to tennis as the host city of the Australian Open. Alongside building my clinical career, I spent four years coaching tennis in junior development and adult coaching, which further sharpened my ability to translate rehabilitation principles into practical, real-world movement.",
        "Since completing my Certificate IV in Massage Therapy and Diploma of Remedial Massage Therapy in Australia, I've established my own practice and work closely with a trusted network of healthcare professionals. I strongly believe that no single practitioner can do everything, and that collaboration is essential to meaningful, long-term outcomes.",
      ],
    },
    {
      heading: "My philosophy",
      body: [
        "My philosophy combines soft tissue therapy, movement education, and client empowerment. My goal isn't just to reduce pain, but to help people move with confidence, maintain independence, and stay active at every stage of life.",
      ],
    },
  ],
};

export const rebates = {
  eyebrow: "Health funds & rebates",
  heading: "Private health rebates available.",
  body:
    "Remedial massage may be covered under your private health extras, depending on your level of cover. After your session, you'll receive a clear itemised invoice that you can submit directly to your health fund for claiming.",
  points: [
    {
      title: "Private health rebates",
      text: "Claiming is available through most major private health funds, depending on your individual policy.",
    },
    {
      title: "Itemised invoice provided",
      text: "You'll receive a proper invoice with all the details required to submit your claim.",
    },
    {
      title: "No referral needed",
      text: "You can book directly without a doctor's referral.",
    },
  ],
};

/*
 * NOTE: there is deliberately no fallback `testimonials` array here any more.
 *
 * It used to hold three invented quotes that rendered as real client reviews
 * whenever the Google Places call failed, which on a healthcare site is not a
 * risk worth carrying for a cosmetic gap. The Reviews section now shows a link
 * to the Google listing instead when live reviews are unavailable.
 */

export const faqGroups: FaqGroup[] = [
  {
    title: "First visit & treatment",
    items: [
      {
        question: "What should I expect on my first visit?",
        answer:
          "Your first session starts with a conversation about your symptoms, lifestyle, and goals, followed by a movement assessment and treatment tailored to your needs.",
      },
      {
        question: "Do I need a referral?",
        answer:
          "No. You can book directly without a referral. If you'd like to discuss your symptoms or injury beforehand, feel free to get in touch.",
      },
      {
        question: "What should I bring?",
        answer:
          "Wear comfortable clothing and bring any relevant scans, reports, or information related to your injury or condition, if you have them.",
      },
    ],
  },
  {
    title: "Booking & policies",
    items: [
      {
        question: "How does booking work?",
        answer:
          "A 50% deposit is required to confirm your appointment. The remaining balance is paid after your session, unless you choose to pay in full when booking online.",
      },
      {
        question: "What is your cancellation policy?",
        answer:
          "Appointments can be rescheduled or cancelled with at least 24 hours' notice. Changes made within 24 hours, or missed appointments, may result in the deposit being forfeited.",
      },
      {
        question: "Is remedial massage right for my injury?",
        answer:
          "If you're unsure whether treatment is suitable for your pain, injury, or condition, feel free to get in touch before booking. I'm happy to have a chat and see if we're the right fit.",
      },
    ],
  },
];

export const contact = {
  eyebrow: "Visit the clinic",
  heading: "Find me inside The Chiro Collective.",
  body:
    "A calm, professional treatment space in the heart of Mornington, with easy parking and online booking available. If you're dealing with pain, stiffness, or a specific injury and you're unsure if treatment is right for you, feel free to reach out. I'm always happy to chat and see if we're the right fit.",
};

/**
 * Services page (/services) content — copy provided and confirmed by the client.
 */
export const serviceDetail = {
  hero: {
    eyebrow: "Remedial Treatment",
    heading: "Treatment built around you.",
    intro:
      "Every appointment is a full remedial massage treatment, assessment-led and tailored to your body, your history, and what you want to get back to. No two sessions look the same.",
    price: "$147",
    duration: "60 min",
  },
  process: {
    eyebrow: "What to expect",
    heading: "A clear session, every time.",
    steps: [
      {
        title: "Assess",
        text: "We begin with a conversation about your symptoms, lifestyle and goals, followed by a movement assessment to understand how your body moves and what may be contributing to your symptoms.",
      },
      {
        title: "Treat",
        text: "Your treatment is tailored to your assessment, using the techniques most appropriate for your body, your goals, and how you're feeling on the day.",
      },
      {
        title: "Plan",
        text: "You leave with a clear understanding of what's going on and what to do between sessions, with simple movement or self-care strategies to support your recovery.",
      },
    ],
  },
  techniques: {
    eyebrow: "How I work",
    heading: "Techniques I draw on.",
    intro:
      "One session can combine several approaches, chosen for what your body needs on the day.",
    items: [
      {
        name: "Remedial & Deep Tissue Massage",
        text: "Hands-on treatment to relieve muscle tension, improve tissue quality and restore comfortable movement.",
        image: "/images/tech-remedial.jpg",
      },
      {
        name: "Dry Needling",
        text: "Targets persistent muscle tightness and trigger points that haven't responded to hands-on treatment alone.",
        image: "/images/tech-needling.jpg",
      },
      {
        name: "Fire Cupping",
        text: "Uses suction cups to reduce muscle tightness, improve tissue mobility and complement hands-on treatment.",
        image: "/images/tech-cupping.jpg",
      },
      {
        name: "Instrument-Assisted Soft Tissue Mobilisation (IASTM)",
        text: "Specialised tools are used to improve tissue mobility, reduce muscle tightness and support recovery.",
        image: "/images/tech-iastm.jpg",
      },
      {
        name: "Joint Mobilisation",
        text: "Gentle techniques used to restore joint movement and reduce stiffness where mobility is restricted.",
        image: "/images/tech-jointmob.jpg",
      },
      {
        name: "Movement & Rehab Guidance",
        text: "Simple exercises and movement strategies to help you recover and stay moving between sessions.",
        image: "/images/tech-movement.jpg",
      },
    ],
  },
  helpsWith: {
    eyebrow: "Who it's for",
    heading: "What it can help with.",
    intro:
      "Remedial treatment supports a wide range of everyday and sporting complaints.",
    items: [
      {
        title: "Persistent Pain & Tension",
        text: "Ongoing neck, back, shoulder and hip pain or muscle tension that keeps returning.",
      },
      {
        title: "Sports & Overuse Injuries",
        text: "Helping active people recover from sporting injuries, training overload and repetitive strain.",
      },
      {
        title: "Mobility & Recovery",
        text: "Improve movement, reduce stiffness and regain confidence after injury or surgery.",
      },
      {
        title: "Work & Lifestyle Strain",
        text: "Aches and stiffness from long hours at a desk, physical work or everyday life.",
      },
    ],
    note: "Not sure if treatment is right for you? Get in touch, I'm happy to answer your questions before you book.",
  },
  pricing: {
    eyebrow: "Pricing",
    heading: "Simple and transparent.",
    body:
      "$147 for a 60-minute treatment. A 50% deposit confirms your booking, with the balance paid after your session. Remedial massage may be claimable through your private health extras, and you'll receive an itemised invoice to submit to your fund.",
  },
};

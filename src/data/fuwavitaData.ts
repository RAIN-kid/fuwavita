export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavCategory {
  label: string;
  href: string;
  items: NavSubItem[];
}

export const siteConfig = {
  name: "FUWAVITA",
  fullName: "Furaha ya Wanawake Wajasiriamali kwa Viziwi Tanzania",
  tagline: "EMPOWERMENT · INCLUSION · EQUALITY",
  motto: "Disability is Not Inability",
  regInfo: "Registered NGO in Tanzania (Reg. No. 17120)",
  founder: "Aneth Gerana Isaya",
  office: "Block No. 2, Mwananyamala, Kinondoni, Dar es Salaam, Tanzania",
  postal: "P.O. Box 12736, Dar es Salaam, Tanzania",
  email: "fuwavitadeaf@yahoo.com",
  website: "https://fuwavita.org/",
  instagram: "https://www.instagram.com/fuwavitadeaf/",
};

export const navigationMenu: NavCategory[] = [
  {
    label: "About Us",
    href: "/about",
    items: [
      { label: "Who We Are & Our History", href: "/about#who-we-are" },
      { label: "Vision, Mission & Values", href: "/about#vision-mission" },
      { label: "Leadership, Governance & Team", href: "/about#governance" },
    ],
  },
  {
    label: "Our Work",
    href: "/programs",
    items: [
      { label: "Six Programme Pillars", href: "/programs#pillars" },
      { label: "Our Approach", href: "/programs#approach" },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
    items: [
      { label: "2026 Active Projects", href: "/projects#active" },
      { label: "Past Projects & Archive", href: "/projects#archive" },
    ],
  },
  {
    label: "Our Impact",
    href: "/impact",
    items: [
      { label: "Impact & Outcomes", href: "/impact#glance" },
      { label: "Stories & Case Studies", href: "/impact#stories" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    items: [
      { label: "Reports & Policies", href: "/resources#reports" },
      { label: "News, Events & Gallery", href: "/resources#news-events" },
    ],
  },
 {
    label: "Get Involved",
    href: "/contact",
    items: [
      { label: "Become a Partner", href: "/contact#partner" },
      { label: "Volunteer With Us", href: "/contact#volunteer" },
      { label: "Support Our Work", href: "/contact#support" },
      { label: "Contact Us", href: "/contact#contact-us" },
    ],
  },
];

export const heroData = {
  headline: "Empowering Women with Disabilities to Lead, Thrive and Shape Their Future.",
  supportingCopy:
    "FUWAVITA works alongside women, girls and children with disabilities in Tanzania to advance their rights, strengthen economic independence and create opportunities for leadership, safety and full participation in society.",
  primaryCta: { label: "Explore Our Work", href: "/programs" },
  secondaryCta: { label: "Partner With Us", href: "/contact" },
  trustStrip:
    "Established in 2008 | Registered NGO in Tanzania (Reg. No. 17120) | Working with women, girls and children with disabilities",
  heroImage: "/hero-fuwavita.webp",
};

export const homepageProofPoints = [
  {
    label: "People Reached",
    value: 5000,
    suffix: "+",
  },
  {
    label: "Women Trained",
    value: 500,
    suffix: "",
  },
  {
    label: "Businesses Funded",
    value: 327,
    suffix: "",
  },
];

export const whoWeAreTeaser = {
  eyebrow: "About Us",
  headlineStart: "Turning",
  headlineHighlight: "Inclusion into Lived Reality",
  description:
    "FUWAVITA — Furaha ya Wanawake Wajasiriamali kwa Viziwi Tanzania — is a Tanzanian non-governmental organization founded by Deaf advocate Aneth Gerana Isaya. We advance the rights, self-reliance, and leadership of women, girls, and children with disabilities by connecting practical entrepreneurship with Tanzanian Sign Language access, child protection, and community advocacy.",
  founderName: "Aneth Gerana Isaya",
  founderTitle: "Founder & Executive Director",
  ctaLabel: "Learn More",
  ctaHref: "/about",
  badgeText: "EST. 2008 • TANZANIA • WOMEN-LED NGO • ",
  collageImages: {
    topLeft:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=85&w=800",
    topRight:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=85&w=600",
    bottomLeft:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=600",
    bottomRight:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=85&w=800",
  },
};

export const focusAreasData = [
  {
    slug: "inclusive-livelihoods",
    title: "Inclusive Livelihoods & Entrepreneurship",
    description:
      "Building practical vocational skills, enterprise readiness, startup equipment access, finance linkages, and market opportunities for women with disabilities.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=900",
  },
  {
    slug: "leadership-rights",
    title: "Leadership, Rights & Civic Participation",
    description:
      "Strengthening self-advocacy, civic education, confidence, and representation of women with disabilities in local and national decision-making.",
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=85&w=900",
  },
  {
    slug: "deaf-inclusion",
    title: "Deaf Inclusion & Accessible Communication",
    description:
      "Expanding Tanzanian Sign Language learning, qualified interpretation, and accessible information across families, schools, and public institutions.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=85&w=900",
  },
  {
    slug: "gender-justice",
    title: "Gender Justice & Child Protection",
    description:
      "Preventing gender-based violence against Deaf girls, boys, and women through accessible rights education, child safeguarding, and safe referral pathways.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=85&w=900",
  },
  {
    slug: "climate-justice",
    title: "Climate Justice & Community Resilience",
    description:
      "Ensuring women and girls with disabilities access inclusive disaster preparedness, climate information, and resilient local livelihoods.",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=85&w=900",
  },
  {
    slug: "peace-security",
    title: "Peace, Security & Social Cohesion",
    description:
      "Supporting safe participation, community dialogue, and leadership of women with disabilities in local peace and safety initiatives.",
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=85&w=900",
  },
];

export const ourApproachSteps = [
  {
    step: "01",
    title: "Listen First",
    detail:
      "We begin with community entry and listening to understand local priorities, barriers, and strengths.",
  },
  {
    step: "02",
    title: "Co-Design Together",
    detail:
      "Programmes are shaped alongside women, girls, and families with disabilities—never simply delivered to them.",
  },
  {
    step: "03",
    title: "Accessible Delivery",
    detail:
      "Tanzanian Sign Language, accessible venues, and inclusive materials are built in from day one.",
  },
  {
    step: "04",
    title: "Lasting Impact",
    detail:
      "We partner with local institutions and follow up to ensure sustainable livelihoods, safety, and voice.",
  },
];

export const projects2026 = [
  {
    slug: "climate-justice-women-girls",
    pillar: "Climate Justice",
    duration: "2026 • Active",
    title: "Climate Justice for Women and Girls with Disabilities",
    partners: "Mission 21 International • ICCASA Africa",
    summary:
      "Strengthening the participation and preparedness of women and girls with disabilities in local climate action and resilience.",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=85&w=900",
  },
  {
    slug: "economic-empowerment-pwds",
    pillar: "Inclusive Livelihoods",
    duration: "2026 • Active",
    title: "Economic Empowerment for Women with Disabilities & Caregivers",
    partners: "CODISO Tanzania • Mission 21 International • Make My Tomorrow UK",
    summary:
      "Delivering accessible vocational skills, enterprise coaching, equipment support, and market linkages for sustainable incomes.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=900",
  },
  {
    slug: "ending-violence-deaf-children",
    pillar: "Child Protection",
    duration: "2026 • Active",
    title: "Ending Violence Towards Deaf Girls and Boys",
    partners: "Ignite Philanthropy",
    summary:
      "Building safer homes and schools through accessible child-rights education, caregiver engagement, and safe referral pathways.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=85&w=900",
  },
  {
    slug: "peace-security-women-disabilities",
    pillar: "Peace & Security",
    duration: "2026 • Active",
    title: "Promoting Peace and Security for Women with Disabilities",
    partners: "Strategy for Humanity Education Fund",
    summary:
      "Advancing the representation, safety awareness, and active voice of women with disabilities in community peace forums.",
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=85&w=900",
  },
];

export const timelineMilestones = [
  {
    period: "2008 – 2010",
    title: "Foundation & Registration",
    detail:
      "Established in 2008 by Aneth Gerana Isaya and officially registered in 2010 as a Tanzanian NGO (Reg. No. 17120).",
  },
  {
    period: "2011 – 2015",
    title: "First Enterprises & Rights Education",
    detail:
      "Trained 15 young women through SIDO with Abilis Foundation seed capital; expanded HIV, property rights, and civic awareness.",
  },
  {
    period: "2016 – 2018",
    title: "Regional Expansion & Soft Loans",
    detail:
      "Trained 100 women in Morogoro (75 launched businesses) and 300 in Dar es Salaam with Presidential Trust Fund & City Council loans.",
  },
  {
    period: "2019 – 2020",
    title: "Political Leadership & Digital Pivot",
    detail:
      "Leadership programme saw 3 Deaf women win local posts and 5 contest parliamentary seats; launched WhatsApp training during COVID-19.",
  },
  {
    period: "2022 – 2023",
    title: "Centre of Learning & Equipment Grants",
    detail:
      "Inaugurated the Entrepreneurship Centre of Learning, distributed TZS 1M seed grants & grinding machines, and launched a Sign Language YouTube channel.",
  },
  {
    period: "2024 – 2026",
    title: "Safeguarding, Climate & Peace",
    detail:
      "Trained 100 Deaf children, parents, and teachers in Sign Language and scaled child safeguarding, leadership, and 2026 climate justice initiatives.",
  },
];

export const newsAndEventsData = [
  {
    slug: "climate-justice-dialogue-2026",
    category: "Advocacy",
    date: "2026",
    title: "Climate Justice for Women and Girls with Disabilities",
    summary:
      "Strengthening inclusive climate resilience and community voice alongside Mission 21 and ICCASA Africa.",
    fullStory: [
      "Women and girls with disabilities are disproportionately affected by floods, heatwaves, and climate-related livelihood shocks, yet emergency alerts and local adaptation plans rarely include accessible formats or Tanzanian Sign Language.",
      "In partnership with Mission 21 International and ICCASA Africa, FUWAVITA convened community dialogues and resilience planning sessions bringing Deaf women, youth with disabilities, and local environmental leaders together.",
      "Participants co-designed practical community action plans ensuring early-warning information, green enterprise opportunities, and disaster preparedness reach every household.",
    ],
    quote:
      "Climate justice is only real when women and girls with disabilities have accessible information and a seat at the resilience table.",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=85&w=900",
  },
  {
    slug: "sign-language-child-safeguarding",
    category: "Training",
    date: "2026",
    title: "Sign Language & Child Safeguarding Workshops",
    summary:
      "Practical Tanzanian Sign Language and safety sessions for Deaf children, parents, and teachers.",
    fullStory: [
      "When Deaf children cannot communicate freely with parents or teachers, they face heightened isolation and barriers to reporting abuse or seeking help.",
      "FUWAVITA's interactive Tanzanian Sign Language (TSL) and child safeguarding workshops unite Deaf learners, caregivers, and school educators in practical, visual learning sessions.",
      "Together, families and schools build shared vocabulary around bodily autonomy, child rights, and trusted referral pathways so every Deaf girl and boy grows up safe and heard.",
    ],
    quote:
      "A shared language at home and at school is the strongest foundation for protecting Deaf children.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=85&w=700",
  },
  {
    slug: "women-enterprise-showcase-2026",
    category: "Enterprise",
    date: "2026",
    title: "Vocational Skills & Business Coaching for Women",
    summary:
      "Hands-on production quality, pricing, and market linkage sessions for women entrepreneurs.",
    fullStory: [
      "At the FUWAVITA Entrepreneurship Centre of Learning, women with disabilities and caregivers gain practical production skills delivered directly in Tanzanian Sign Language.",
      "Recent coaching sessions focused on product packaging, accurate unit pricing, digital customer outreach, and connecting women-led enterprises to local trade fairs and institutional buyers.",
      "Graduates leave equipped not only with technical skills, but with business plans and peer networks that sustain steady household incomes.",
    ],
    quote:
      "Accessible skills training turns talent into sustainable businesses owned and led by women with disabilities.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=700",
  },
];

export const partnerLogos = [
  { name: "Mission 21 International", src: "/logos/21-logo.webp" },
  { name: "Ignite Philanthropy", src: "/logos/ignite-logo.avif" },
  { name: "Women Win", src: "/logos/Women-Win-logo.png" },
  { name: "Mobility International USA (MIUSA)", src: "/logos/miusa-logo.jpg" },
  { name: "Make My Tomorrow UK", src: "/logos/make-tumorow-logo.webp" },
  { name: "ICCASA Africa", src: "/logos/ICCASA-NAME-LOGO-only.png" },
  { name: "Strategy for Humanity Education Fund", src: "/logos/funding-strategy.png" },
  { name: "Abilis Foundation", src: "/logos/Abillis-logo.png" },
  { name: "UNESCO", src: "/logos/Logo_UNESCO_2021.svg.webp" },
  { name: "International Labour Organization (ILO)", src: "/logos/ilo-logo.png" },
  { name: "Legal Services Facility (LSF)", src: "/logos/lsf-logo.png" },
  { name: "Global Peace Women", src: "/logos/globalpeacewomen.jpg" },
  { name: "SIDO Tanzania", src: "/logos/sido.png" },
  { name: "Kinondoni Municipal Council", src: "/logos/kinondoni.jpg" },
];

export const aboutPageData = {
  header: {
    eyebrow: "About Us",
    titleStart: "Women-Led,",
    titleHighlight: "Rights-Driven & Rooted in Tanzania.",
    description:
      "Founded by Deaf Tanzanian advocate Aneth Gerana Isaya, FUWAVITA works alongside women, girls, and children with disabilities to turn dignity, accessible communication, and economic independence into everyday reality.",
    images: {
      main: "/hero-fuwavita.webp",
      topSide:
        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=85&w=700",
      bottomSide:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=85&w=700",
    },
  },
  whoWeAre: {
    titleStart: "Who We Are &",
    titleHighlight: "Our Story Since 2008",
    paragraphs: [
      "FUWAVITA — Furaha ya Wanawake Wajasiriamali kwa Viziwi Tanzania — was established in 2008 and officially registered in 2010 as a Tanzanian non-governmental organization (Reg. No. 17120) headquartered in Kinondoni, Dar es Salaam.",
      "Founded by Deaf advocate Aneth Gerana Isaya, the organization began as a response to the exclusion of Deaf women and women with disabilities from vocational skills, startup capital, sign language communication, and public leadership.",
      "Today, FUWAVITA connects practical entrepreneurship with Tanzanian Sign Language education, child safeguarding, climate resilience, and civic leadership across Tanzania.",
    ],
    collage: {
      topLeft:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=800",
      topRight:
        "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=85&w=700",
      bottomWide:
        "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=85&w=900",
    },
    highlights: [
      { label: "Established", value: "2008 • Reg. No. 17120" },
      { label: "Head Office", value: "Kinondoni, Dar es Salaam" },
      { label: "Guiding Motto", value: "Disability is Not Inability" },
    ],
  },
  visionMission: {
    vision:
      "An inclusive Tanzanian society where women, girls, and children with disabilities enjoy equal rights, accessible communication, economic independence, and full leadership.",
    visionImage:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=85&w=900",
    mission:
      "To empower women, girls, and children with disabilities through practical entrepreneurship, Tanzanian Sign Language access, rights advocacy, child protection, and strategic partnerships.",
    missionImage:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=85&w=900",
    values: [
      {
        title: "Dignity & Agency",
        detail:
          "Women and girls with disabilities lead their own choices, enterprises, and futures.",
      },
      {
        title: "Communication Access",
        detail:
          "Tanzanian Sign Language is a fundamental right across homes, schools, and services.",
      },
      {
        title: "Practical Skills",
        detail:
          "Pairing rights awareness with real vocational training, equipment, and market linkages.",
      },
      {
        title: "Safeguarding & Trust",
        detail:
          "Zero tolerance for abuse, transparent stewardship, and survivor-centred protection.",
      },
    ],
  },
  leadershipAndGovernance: {
    founder: {
      name: "Aneth Gerana Isaya",
      role: "Founder & Executive Director",
      bio: "A Deaf Tanzanian social entrepreneur, disability-rights advocate, and Mandela Washington Fellow who founded FUWAVITA in 2008 to create pathways to economic self-reliance and public leadership for Deaf women and women with disabilities.",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=85&w=800",
    },
    teamMembers: [
      {
        name: "Neema Mwakalinga",
        role: "Programmes Coordinator",
        bio: "Leads inclusive livelihoods, vocational cohorts, and district partner coordination.",
        image:
          "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=85&w=700",
      },
      {
        name: "Baraka Josephat",
        role: "TSL & Deaf Inclusion Lead",
        bio: "Coordinates Tanzanian Sign Language training for families, teachers, and institutions.",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=85&w=700",
      },
      {
        name: "Rehema Komba",
        role: "Safeguarding & Gender Officer",
        bio: "Oversees child protection, GBV prevention workshops, and community referral pathways.",
        image:
          "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=85&w=700",
      },
      {
        name: "Grace Mushi",
        role: "Finance & Grants Administrator",
        bio: "Manages donor financial compliance, enterprise microloan tracking, and audits.",
        image:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=85&w=700",
      },
    ],
    governancePillars: [
      {
        title: "Board of Directors",
        detail:
          "Independent strategic oversight, policy approval, and fiduciary accountability led by women with disabilities.",
      },
      {
        title: "Child & Adult Safeguarding",
        detail:
          "Strict safeguarding protocols, informed consent standards, and confidential reporting across all programmes.",
      },
      {
        title: "Financial Transparency",
        detail:
          "Dedicated project accounting, procurement controls, and audited reporting for every institutional partner.",
      },
    ],
  },
};

export const programsPageData = {
  header: {
    eyebrow: "Our Work",
    titleStart: "Six Connected Pillars for",
    titleHighlight: "Rights, Inclusion & Livelihoods.",
    description:
      "Because social, economic, and communication barriers reinforce one another, FUWAVITA connects vocational entrepreneurship with Tanzanian Sign Language, child protection, climate resilience, and women's leadership.",
    images: {
      main:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=900",
      topSide:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=85&w=700",
      bottomSide:
        "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=85&w=700",
    },
  },
  pillarHighlights: {
    "inclusive-livelihoods": [
      "Vocational production & SIDO-standard skills training",
      "Business management, costing & record-keeping",
      "Startup equipment grants & low-interest loan linkages",
    ],
    "leadership-rights": [
      "Self-advocacy & civic leadership workshops",
      "Policy dialogues with local and national leaders",
      "Support for women with disabilities contesting public office",
    ],
    "deaf-inclusion": [
      "Tanzanian Sign Language (TSL) classes for families & teachers",
      "Qualified Sign Language interpretation in public spaces",
      "Accessible digital & YouTube learning resources",
    ],
    "gender-justice": [
      "Accessible GBV prevention & bodily autonomy education",
      "Child safeguarding training in Deaf schools & homes",
      "Confidential, survivor-centred legal & health referrals",
    ],
    "climate-justice": [
      "Inclusive climate adaptation & disaster preparedness",
      "Accessible early-warning & environmental information",
      "Climate-resilient local livelihoods for women & girls",
    ],
    "peace-security": [
      "Women with disabilities in community peace committees",
      "Safe community dialogue & conflict prevention",
      "Personal safety & public space accessibility advocacy",
    ],
  } as Record<string, string[]>,
};

export const projectsPageData = {
  header: {
    eyebrow: "Projects",
    titleStart: "Turning Inclusion Into",
    titleHighlight: "Measurable Action.",
    description:
      "Explore FUWAVITA's active 2026 initiatives and documented track record of community-led programmes implemented alongside local and international partners across Tanzania.",
    images: {
      main:
        "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=85&w=900",
      topSide:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=700",
      bottomSide:
        "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=85&w=700",
    },
  },
  pastProjectsArchive: [
    {
      slug: "tsl-child-safeguarding-2024",
      pillar: "Deaf Inclusion",
      duration: "2024 • Completed",
      title: "Tanzania Sign Language & Deaf Child Safeguarding Initiative",
      partners: "Ignite Philanthropy & Local Schools",
      summary:
        "Trained 50 Deaf children alongside 25 parents and 25 teachers, resulting in 70% reporting stronger daily communication at home and school.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=85&w=900",
    },
    {
      slug: "centre-of-learning-grants-2022",
      pillar: "Inclusive Livelihoods",
      duration: "2022 – 2023 • Completed",
      title: "Entrepreneurship Centre of Learning & Equipment Grants",
      partners: "Women Win (FREE FUND) & Make My Tomorrow UK",
      summary:
        "Inaugurated the training hub, distributed TZS 1M startup grants and grinding machines, and launched FUWAVITA's Sign Language YouTube channel.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=900",
    },
    {
      slug: "deaf-women-leadership-2019",
      pillar: "Leadership & Rights",
      duration: "2019 – 2020 • Completed",
      title: "Deaf Women Political Leadership & Digital Resilience",
      partners: "MIUSA, Global Peace Women & Local Councils",
      summary:
        "3 Deaf women won local leadership posts and 5 contested parliamentary seats; transitioned training to WhatsApp during COVID-19.",
      image:
        "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=85&w=900",
    },
    {
      slug: "regional-soft-loans-2016",
      pillar: "Enterprise Growth",
      duration: "2016 – 2020 • Completed",
      title: "Regional Entrepreneurship & Soft-Loan Expansion",
      partners: "SIDO, Presidential Trust Fund & Kinondoni Municipal Council",
      summary:
        "500 women completed entrepreneurship training and 327 operated independent small businesses across Dar es Salaam and Morogoro.",
      image:
        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=85&w=900",
    },
  ],
};

export const impactPageData = {
  header: {
    eyebrow: "Our Impact",
    titleStart: "Real Lives Changed,",
    titleHighlight: "Voices Heard & Futures Built.",
    description:
      "Since 2008, FUWAVITA has turned inclusion into measurable economic independence, accessible Sign Language communication, child safety, and public leadership for women, girls, and children with disabilities.",
    images: {
      main:
        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=85&w=900",
      topSide:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=700",
      bottomSide:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=85&w=700",
    },
  },
  outcomeMetrics: [
    {
      number: "5,000+",
      label: "People Reached",
      detail: "Women, girls, Deaf children, parents, and community leaders engaged across Tanzania.",
      accent: "blue",
    },
    {
      number: "500",
      label: "Women Trained",
      detail: "Completed practical entrepreneurship, financial literacy, and vocational skills training.",
      accent: "gold",
    },
    {
      number: "327",
      label: "Businesses Launched",
      detail: "Women operating independent small enterprises supported with grants, equipment, and loans.",
      accent: "deep",
    },
    {
      number: "70%",
      label: "Communication Gain",
      detail: "Deaf children, parents, and teachers reporting stronger daily Sign Language connection.",
      accent: "blue",
    },
    {
      number: "100+",
      label: "School & Family Allies",
      detail: "Deaf learners, caregivers, and educators equipped in child safeguarding and TSL.",
      accent: "gold",
    },
    {
      number: "8",
      label: "Women in Civic Races",
      detail: "3 Deaf women won local leadership posts and 5 contested parliamentary seats.",
      accent: "deep",
    },
  ],
  awards: [
    {
      year: "International Fellowship",
      title: "Mandela Washington Fellowship (YALI)",
      issuer: "U.S. Department of State",
      summary:
        "Recognized Founder Aneth Gerana Isaya among Africa's emerging civic and disability-rights leaders driving social enterprise and inclusion.",
    },
    {
      year: "Global Gender & Disability Honour",
      title: "Women Win & Global Fund Recognition",
      issuer: "Women Win / Global Women's Leadership",
      summary:
        "Awarded institutional backing and recognition for pioneering economic empowerment and leadership hubs led by Deaf women in East Africa.",
    },
    {
      year: "National Enterprise Excellence",
      title: "Disability Entrepreneurship & Inclusion Award",
      issuer: "Tanzania Disability & Enterprise Partners",
      summary:
        "Honoured for connecting over 300 women with disabilities to SIDO technical training, startup machinery, and municipal soft-loan schemes.",
    },
    {
      year: "Deaf Advocacy & Safeguarding",
      title: "Champion for Tanzanian Sign Language & Child Protection",
      issuer: "National Civil Society & Education Alliances",
      summary:
        "Celebrated for advancing accessible education, Sign Language literacy, and violence prevention for Deaf girls and boys.",
    },
  ],
  stories: [
    {
      slug: "from-training-to-independent-enterprise",
      category: "Economic Independence",
      date: "Case Study",
      title: "From Vocational Training to Owning a Thriving Local Enterprise",
      summary:
        "How accessible business coaching, SIDO production skills, and startup equipment enabled Deaf women entrepreneurs to earn steady household incomes.",
      fullStory: [
        "For many Deaf women in Dar es Salaam and Morogoro, exclusion from mainstream vocational centres meant having talent and determination without accessible instruction or startup capital.",
        "Through FUWAVITA's Entrepreneurship Centre of Learning, cohorts receive instruction delivered directly in Tanzanian Sign Language alongside hands-on product manufacturing, costing, customer service, and record-keeping.",
        "Supported with startup seed grants, grinding machines, and linkages to municipal soft loans, over 327 trained women have launched independent businesses—transforming household income, confidence, and standing in their communities.",
      ],
      quote:
        "When training is delivered in our own language and backed with real tools, we do not ask for charity—we build businesses that support our families.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=900",
    },
    {
      slug: "bridging-communication-at-home-and-school",
      category: "Deaf Inclusion",
      date: "Case Study",
      title: "Bridging the Sign Language Gap Between Deaf Children & Parents",
      summary:
        "Bringing 50 Deaf learners, 25 parents, and 25 teachers together in shared Tanzanian Sign Language classes to strengthen family bonds and school safety.",
      fullStory: [
        "Over 90% of Deaf children are born to hearing parents who often have no initial access to Tanzanian Sign Language, creating painful communication gaps at home and vulnerability in school.",
        "In partnership with Ignite Philanthropy and local schools, FUWAVITA designed joint Tanzanian Sign Language and child safeguarding workshops bringing Deaf children, caregivers, and teachers into the same learning space.",
        "Following the workshops, 70% of participating families and teachers reported stronger everyday communication, safer reporting pathways, and deeper trust between children and adults.",
      ],
      quote:
        "Learning Sign Language alongside my child opened a door that had been closed for years—now we talk about school, feelings, and safety every day.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=85&w=900",
    },
    {
      slug: "deaf-women-stepping-into-public-leadership",
      category: "Leadership & Voice",
      date: "Case Study",
      title: "Deaf Women Stepping Forward Into Civic & Political Leadership",
      summary:
        "Equipping women with disabilities with self-advocacy, campaign confidence, and civic skills—resulting in local election victories and parliamentary candidacies.",
      fullStory: [
        "Women with disabilities have historically been absent from local council tables and national policy debates where decisions affecting their lives are made.",
        "Through FUWAVITA's leadership and civic participation programme, women with disabilities gained practical training in public speaking, policy advocacy, and community mobilization.",
        "As a milestone outcome, three Deaf women won local leadership positions and five stepped forward to contest parliamentary seats—inspiring a new generation of girls with disabilities to claim their civic voice.",
      ],
      quote:
        "Nothing about women with disabilities should be decided without us in the room and at the leadership table.",
      image:
        "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=85&w=900",
    },
  ],
};

export const getInvolvedPageData = {
  header: {
    eyebrow: "Get Involved",
    titleStart: "Stand With Women & Girls",
    titleHighlight: "With Disabilities in Tanzania.",
    description:
      "Whether you are an institutional funder, technical partner, skilled volunteer, or individual supporter, your collaboration expands economic independence, Sign Language access, and safety.",
    images: {
      main: "/hero-fuwavita.webp",
      topSide:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=700",
      bottomSide:
        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=85&w=700",
    },
  },
  partnerTracks: [
    {
      title: "Institutional & Programme Funding",
      detail:
        "Co-fund multi-year initiatives in climate justice, child safeguarding, Sign Language education, and women's civic leadership.",
    },
    {
      title: "Technical & Vocational Collaboration",
      detail:
        "Partner with our Entrepreneurship Centre of Learning to deliver accredited production, financial literacy, and digital skills.",
    },
    {
      title: "Market & Enterprise Linkages",
      detail:
        "Open supply chains, retail exhibitions, and micro-finance pathways for businesses led by women with disabilities.",
    },
  ],
  volunteerRoles: [
    {
      role: "Tanzanian Sign Language (TSL) & Deaf Education",
      detail: "Assist in community Sign Language workshops, youth mentorship, and accessible content creation.",
    },
    {
      role: "Business, Accounting & Digital Coaching",
      detail: "Mentor women entrepreneurs in bookkeeping, branding, packaging, and e-commerce.",
    },
    {
      role: "Research, Documentation & Communications",
      detail: "Support impact storytelling, photography, grant documentation, and policy briefs.",
    },
  ],
  supportAreas: [
    {
      item: "Startup Production Equipment",
      detail: "Fund sewing machines, grinding mills, and soap/food-processing tools for women graduates.",
    },
    {
      item: "Centre of Learning Operations",
      detail: "Sponsor accessible training materials, Sign Language interpreters, and learner transport.",
    },
    {
      item: "Deaf Child Safeguarding Kits",
      detail: "Equip Deaf children, parents, and teachers with visual TSL safety guides and school workshops.",
    },
  ],
  donationTiers: [
    {
      amount: "TZS 50,000 / $20",
      title: "Sign Language Learning Kit",
      impact:
        "Provides visual Tanzanian Sign Language and child-safety learning materials for a Deaf student and family.",
      accent: "white",
    },
    {
      amount: "TZS 250,000 / $100",
      title: "Vocational Skills & Starter Pack",
      impact:
        "Covers hands-on enterprise coaching, raw materials, and product certification support for one woman entrepreneur.",
      accent: "blue",
    },
    {
      amount: "TZS 1,000,000 / $400",
      title: "Women's Enterprise Seed Grant",
      impact:
        "Launches a woman-led small business with startup capital and essential production equipment.",
      accent: "gold",
    },
  ],
};

export const resourcesPageData = {
  header: {
    eyebrow: "Resources",
    titleStart: "Reports, Policies,",
    titleHighlight: "News & Community Gallery.",
    description:
      "Access FUWAVITA's institutional reports, safeguarding frameworks, latest programme updates, and visual highlights from our work across Tanzania.",
    images: {
      main:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=85&w=900",
      topSide:
        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=85&w=700",
      bottomSide:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=700",
    },
  },
  reportsAndPolicies: [
    {
      category: "Annual Report",
      year: "2025 / 2026",
      title: "FUWAVITA Annual Impact & Financial Summary",
      detail:
        "Comprehensive overview of women trained, enterprise grants distributed, Sign Language outreach, and donor accountability.",
      accent: "blue",
    },
    {
      category: "Safeguarding Policy",
      year: "Active Standard",
      title: "Child & Vulnerable Adult Protection Policy",
      detail:
        "Mandatory safeguarding protocols, confidential reporting channels, and survivor-centred referral standards across all schools and communities.",
      accent: "gold",
    },
    {
      category: "Inclusion Framework",
      year: "Institutional Guide",
      title: "Tanzanian Sign Language & Accessibility Protocol",
      detail:
        "Practical standards ensuring Deaf-led facilitation, qualified TSL interpretation, and inclusive venues in every project.",
      accent: "deep",
    },
    {
      category: "Governance & Compliance",
      year: "Reg. No. 17120",
      title: "NGO Constitution, Procurement & Audit Charter",
      detail:
        "Board oversight structure, anti-fraud controls, and transparent grant management guidelines for institutional partners.",
      accent: "light",
    },
  ],
  galleryImages: [
    {
      src: "/hero-fuwavita.webp",
      caption: "Women leaders and community members celebrating inclusion",
      span: "md:col-span-6",
    },
    {
      src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=800",
      caption: "Vocational production & enterprise skills training",
      span: "md:col-span-6",
    },
    {
      src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=85&w=800",
      caption: "Tanzanian Sign Language & child safeguarding session",
      span: "md:col-span-4",
    },
    {
      src: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=85&w=800",
      caption: "Civic leadership & rights advocacy forum",
      span: "md:col-span-4",
    },
    {
      src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=85&w=800",
      caption: "Inclusive climate resilience & community dialogue",
      span: "md:col-span-4",
    },
  ],
};
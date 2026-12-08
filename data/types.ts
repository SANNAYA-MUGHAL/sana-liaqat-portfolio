export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ProofStripItem {
  value: string;
  label: string;
  context: string;
}

export interface CvTrack {
  id: string;
  roleTitle: string;
  summary: string;
  pdfUrl: string;
  docxUrl: string;
}

export type ContactTopicOption =
  | 'Product Manager role'
  | 'Project and Delivery Manager role'
  | 'QA Manager role'
  | 'Technical Support Manager role'
  | 'Collaboration'
  | 'Other';

export interface RoleICanFillCard {
  id: string;
  title: string;
  forWho: string;
  whatIDo: string[];
  proof: string;
  discussTopic: ContactTopicOption;
  cvTrackId: string;
}

export interface SkillWithProofItem {
  id: string;
  skill: string;
  featuredOnHome: boolean;
  where: string;
  whatIDid: string;
  summaryLine: string;
  isTodo?: boolean;
}

export interface CaseStudyFlowStep {
  label: string;
  detail?: string;
  badge?: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  projectNumber: string;
  category: 'PRODUCT DISCOVERY' | 'PLATFORM' | 'PAYMENTS' | 'MARKETPLACE' | 'AUTOMATION' | 'ANALYTICS';
  featuredOnHome: boolean;
  isFlagship?: boolean;
  title: string;
  homeTitle: string;
  subtitle: string;
  shortDescription: string;
  metric: string;
  metricLabel: string;
  tags: string[];
  company: string;
  domain: string;
  role: string;
  problem: string;
  myRoleDescription: string;
  discovery: {
    overview: string;
    keyPoints: string[];
    behaviouralCauses?: string[];
    technicalCauses?: string[];
  };
  productInsight?: string;
  solution: {
    overview: string;
    keyFeatures: string[];
    userJourneyBefore?: string[];
    userJourneyAfter?: string[];
  };
  productDecisions: string[];
  complexity: {
    technical: string[];
    operational: string[];
  };
  outcome: {
    primaryMetric: string;
    description: string;
    highlights: string[];
  };
  whatILearned: string[];
  flowDiagram?: {
    steps: CaseStudyFlowStep[];
  };
}

export interface BuiltProduct {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  featuredOnHome: boolean;
  problem: string;
  whatItDoes: string;
  humanControl: string;
  overview: string;
  workflowSteps: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface ExperienceRole {
  company: string;
  title: string;
  location: string;
  period: string;
  domain: string;
  summary: string;
  focusAreas: string[];
  details: string[];
}

export interface HowIWorkStep {
  step: string;
  title: string;
  line: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: 'Completed' | 'In Progress';
  dateBadge?: string;
  description: string;
  skillTags: string[];
}

export interface AwardItem {
  id: string;
  title: string;
  subtitle?: string;
  organization: string;
  date: string;
  category: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
  credential?: string;
  statusBadge?: string;
  isDeveloping?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  location: string;
}

export interface CareerStep {
  stage: string;
  subtitle: string;
  insight: string;
  details: string[];
}

export interface CapabilityItem {
  title: string;
  category: string;
  description: string;
  skills: string[];
}

export interface CommerceNode {
  id: string;
  label: string;
  stepNumber: number;
  description: string;
  externalSystems?: string[];
  responsibilities: string[];
  relatedProjects: string[];
}

export interface FinTechNode {
  id: string;
  label: string;
  stepNumber: number;
  description: string;
  externalSystems?: string[];
  regulatoryFocus: string;
}

export interface BeyondProductItem {
  title: string;
  activity: string;
  description: string;
  iconName: 'chess' | 'activity' | 'lightbulb';
}

export interface PortfolioContent {
  seo: {
    title: string;
    description: string;
    siteName: string;
    keywords: string[];
    person: {
      name: string;
      jobTitle: string;
      email: string;
      linkedInUrl: string;
      knowsAbout: string[];
    };
  };
  navigation: {
    brandInitials: string;
    brandName: string;
    brandSubtitle: string;
    links: NavLinkItem[];
    cta: {
      label: string;
      href: string;
    };
  };
  hero: {
    status: string;
    headline: string;
    subheading: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
    };
    proofStrip: ProofStripItem[];
  };
  cvDownloads: {
    eyebrow: string;
    heading: string;
    description: string;
    tracks: CvTrack[];
  };
  flagshipSection: {
    eyebrow: string;
    heading: string;
    ctaLabel: string;
  };
  selectedWorkSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    allWorkCtaLabel: string;
  };
  builtProductsSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    seeMoreLabel: string;
    seeMoreDescription: string;
  };
  builtProducts: BuiltProduct[];
  caseStudies: CaseStudy[];
  experienceSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  experience: ExperienceRole[];
  rolesICanFillSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    cards: RoleICanFillCard[];
  };
  howIWorkSection: {
    eyebrow: string;
    heading: string;
    steps: HowIWorkStep[];
  };
  skillsWithProofSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    aboutHeading: string;
    aboutSubheading: string;
    viewMoreLabel: string;
    items: SkillWithProofItem[];
  };
  credentialsSection: {
    eyebrow: string;
    heading: string;
    certificationsHeading: string;
    recognitionHeading: string;
    languagesHeading: string;
  };
  certifications: CertificationItem[];
  recognition: AwardItem[];
  languages: LanguageItem[];
  education: EducationItem;
  about: {
    pageEyebrow: string;
    pageTitle: string;
    pageSubtitle: string;
    philosophy: {
      eyebrow: string;
      heading: string;
      paragraphs: string[];
      quote: string;
    };
    capabilitiesEyebrow: string;
    capabilitiesHeading: string;
    capabilities: CapabilityItem[];
    careerJourneyEyebrow: string;
    careerJourneyHeading: string;
    careerJourneySubtitle: string;
    careerJourneyBanner: string;
    careerJourney: CareerStep[];
    fintechPipelineEyebrow: string;
    fintechPipelineHeading: string;
    fintechPipelineSubtitle: string;
    fintechPipelineNodes: FinTechNode[];
    fintechIntegrations: { name: string; badge: string; description: string }[];
    commerceChainEyebrow: string;
    commerceChainHeading: string;
    commerceChainSubtitle: string;
    commerceChainNodes: CommerceNode[];
    commerceExternalSystems: { name: string; role: string }[];
    beyondProductEyebrow: string;
    beyondProductHeading: string;
    beyondProductSubtitle: string;
    beyondProduct: BeyondProductItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    roleLabel: string;
    domainsLabel: string;
    location: string;
    email: string;
    availabilityNote: string;
    form: {
      heading: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      topicLabel: string;
      topics: ContactTopicOption[];
      messageLabel: string;
      messagePlaceholder: string;
      sendButtonLabel: string;
    };
    actions: {
      emailButtonLabel: string;
      copyEmailLabel: string;
      whatsappLabel: string;
      whatsappUrl: string;
      bookCallLabel: string;
      bookCallUrl: string;
      linkedInLabel: string;
      linkedInUrl: string;
      downloadCvLabel: string;
    };
  };
  footer: {
    roleSummary: string;
    email: string;
    linkedInUrl: string;
    linkedInLabel: string;
  };
}

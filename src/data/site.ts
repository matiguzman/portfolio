// ─────────────────────────────────────────────────────────────
// Todo el contenido del sitio vive acá. Para cambiar textos,
// links o proyectos, edita solo este archivo.
// Lo que está entre [CORCHETES] es por completar.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Matías Guzmán',
  shortName: 'matías',
  title: 'Matías Guzmán — FP&A & Finance Automation',
  description:
    'Financial analyst from Chile turning messy numbers into decisions. FP&A, financial modeling and AI-powered reporting. Open to remote roles or relocation to Europe.',
  location: 'Santiago, Chile',
  githubUser: 'matiguzman',
};

export const links = {
  email: 'matiguzman1234@gmail.com',
  linkedin: 'https://www.linkedin.com/in/matiguzman/',
  github: 'https://github.com/matiguzman',
  cv: '/cv.pdf', // deja tu CV en public/cv.pdf
  cfoRemoto: 'https://www.cforemoto.com/',
};

export const capabilities = [
  'FP&A & Forecasting',
  'Financial Modeling',
  'Unit Economics',
  'Reporting Automation',
  'AI Workflows',
  'Dashboards & Tools',
  'Frontend (React)',
];

export const tools = [
  'Excel / Sheets',
  'Looker Studio',
  'Apps Script',
  'Odoo · Defontana · Clay',
  'Claude · Gemini',
  'Git / GitHub',
];

export const background = [
  'MSc Finance, highest distinction',
  'Ingeniería Comercial',
  'Universidad de Chile',
  'Equity portfolio management',
];

export type Project = {
  tag: string;
  title: string;
  body: string;
  highlight?: string; // frase final en blanco
  href?: string; // si existe, el título es un link externo
  caseStudy?: string; // si existe, el título lleva a la página del caso
};

export const projects: Project[] = [
  {
    tag: 'AI · Operations',
    title: 'An AI back office for 20+ client books',
    body: 'A set of Claude skills that opens and closes my day: it checks every connected client against its controls, documents meetings and drafts monthly reports.',
    highlight: 'The last OK is always mine.',
    caseStudy: '/work/ai-back-office',
  },
  {
    tag: 'Automation · AI',
    title: 'The two-hour report',
    body: 'Monthly client reports went from hand-assembled ERP exports to a pipeline built on Apps Script, with Gemini and Claude drafting the analysis.',
    highlight: '2 hours → 15 minutes.',
    caseStudy: '/work/monthly-report',
  },
  {
    tag: 'Data · Costing',
    title: "Sales that weren't making money",
    body: "Normalized a client's sales and cost data and automated nightly loads. The clean model exposed",
    highlight: 'US$500k in incorrectly costed sales.',
  },
  {
    tag: 'FP&A · Advisory',
    title: 'A sales team that cost more than it sold',
    body: 'Rep-by-rep spend and commission analysis, taken to leadership.',
    highlight: 'Team cut by half.',
  },
  {
    tag: 'Modeling · Raise',
    title: 'Three-year P&L for an AI-agent startup',
    body: 'Cohorts, business lines, rev share and Google Cloud costs, behind the projections for',
    highlight: 'a US$500k raise.',
  },
  {
    tag: 'Payments · Unit econ',
    title: 'Following the money across Stripe and dLocal',
    body: 'Crossed payments, refunds, chargebacks and payouts for a global marketplace, then built take rate and margins by line, customer and gateway.',
    caseStudy: '/work/marketplace-unit-economics',
  },
];

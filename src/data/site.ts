// ─────────────────────────────────────────────────────────────
// Todo el contenido de la portada vive acá, en inglés (en) y
// español (es). Para cambiar textos, links o proyectos, edita
// solo este archivo y mantén los dos idiomas a la par.
// ─────────────────────────────────────────────────────────────
import type { Lang } from '../i18n';

export const site = {
  name: 'Matías Guzmán',
  shortName: 'matías',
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

export type Project = {
  tag: string;
  title: string;
  body: string;
  highlight?: string; // frase final en blanco
  href?: string; // si existe, el título es un link externo
  caseStudy?: string; // si existe, el título lleva a la página del caso (sin /es)
};

type Content = {
  title: string;
  description: string;
  capabilities: string[];
  tools: string[];
  background: string[];
  projects: Project[];
};

const tools = [
  'Excel / Sheets',
  'Looker Studio',
  'Apps Script',
  'Odoo · Defontana · Clay',
  'Claude · Gemini',
  'Git / GitHub',
];

export const content: Record<Lang, Content> = {
  en: {
    title: 'Matías Guzmán — FP&A & Finance Automation',
    description:
      'Financial analyst from Chile turning messy numbers into decisions. FP&A, financial modeling and AI-powered reporting. Open to remote roles or relocation to Europe.',
    capabilities: [
      'FP&A & Forecasting',
      'Financial Modeling',
      'Unit Economics',
      'Reporting Automation',
      'AI Workflows',
      'Dashboards & Tools',
      'Frontend (React)',
    ],
    tools,
    background: [
      'MSc Finance, highest distinction',
      'Ingeniería Comercial',
      'Universidad de Chile',
      'Equity portfolio management',
    ],
    projects: [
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
    ],
  },
  es: {
    title: 'Matías Guzmán — FP&A y automatización financiera',
    description:
      'Analista financiero chileno que convierte números desordenados en decisiones. FP&A, modelos financieros y reportes con IA. Abierto a roles remotos o a mudarme a Europa.',
    capabilities: [
      'FP&A y proyecciones',
      'Modelos financieros',
      'Unit economics',
      'Automatización de reportes',
      'Flujos de trabajo con IA',
      'Dashboards y herramientas',
      'Frontend (React)',
    ],
    tools,
    background: [
      'Magíster en Finanzas, distinción máxima',
      'Ingeniería Comercial',
      'Universidad de Chile',
      'Gestión de portafolios de acciones',
    ],
    projects: [
      {
        tag: 'IA · Operaciones',
        title: 'Un back office con IA para más de 20 clientes',
        body: 'Un set de skills de Claude que abre y cierra mi día: revisa cada cliente conectado contra sus controles, documenta las reuniones y redacta los reportes mensuales.',
        highlight: 'El último OK siempre es mío.',
        caseStudy: '/work/ai-back-office',
      },
      {
        tag: 'Automatización · IA',
        title: 'El reporte de dos horas',
        body: 'Los reportes mensuales a clientes pasaron de armarse a mano desde exportaciones del ERP a un pipeline en Apps Script, con Gemini y Claude redactando el análisis.',
        highlight: '2 horas → 15 minutos.',
        caseStudy: '/work/monthly-report',
      },
      {
        tag: 'Datos · Costeo',
        title: 'Ventas que no estaban ganando plata',
        body: 'Normalicé los datos de ventas y costos de un cliente y automaticé las cargas nocturnas. El modelo limpio dejó a la vista',
        highlight: 'US$500k en ventas mal costeadas.',
      },
      {
        tag: 'FP&A · Asesoría',
        title: 'Un equipo comercial que costaba más de lo que vendía',
        body: 'Análisis de gasto y comisiones vendedor por vendedor, presentado a la gerencia.',
        highlight: 'El equipo se redujo a la mitad.',
      },
      {
        tag: 'Modelos · Ronda',
        title: 'Estado de resultados a tres años para una startup de agentes de IA',
        body: 'Cohortes, líneas de negocio, rev share y costos de Google Cloud, detrás de las proyecciones para',
        highlight: 'una ronda de US$500k.',
      },
      {
        tag: 'Pagos · Unit economics',
        title: 'Siguiendo la plata entre Stripe y dLocal',
        body: 'Crucé pagos, devoluciones, contracargos y liquidaciones de un marketplace global, y armé el take rate y los márgenes por línea, cliente y pasarela.',
        caseStudy: '/work/marketplace-unit-economics',
      },
    ],
  },
};

// The three research projects, as shown on the home page and at the top of each project page.
// Every number here comes from the project's own repository (audit of 2026-11-30);
// the source file is named next to each figure on the project page.

export type ResearchProject = {
  slug: string;
  title: string;
  short: string; // the repository name
  period: string;
  summary: string[]; // first line: the page's meta description
  repo: string;
  readMinutes: number;
};

export const research: ResearchProject[] = [
  {
    slug: 'sld',
    title: 'When does a law of motion help a world model?',
    short: 'structured-latent-dynamics',
    period: 'July – November 2026',
    summary: [
      'A world model predicts the future by moving a hidden state forward one step at a time. This study asks whether building a law of motion into its predictor (Koopman modes, a Hamiltonian flow) helps on long rollouts, and under which conditions, on small systems where the truth is known exactly.',
    ],
    repo: 'https://github.com/faresZzz/structured-latent-dynamics',
    readMinutes: 8,
  },
  {
    slug: 'least-action-wm',
    title: 'Can a symplectic world model plan a swing-up?',
    short: 'least-action-wm',
    period: 'November 2026',
    summary: [
      'This project starts from the published code of LeHami (Apache-2.0) and reproduces it, then gives it a harder planning task: swing a pendulum up from rest with a motor too weak to lift it directly, then hold it at the top.',
    ],
    repo: 'https://github.com/faresZzz/least-action-wm',
    readMinutes: 5,
  },
  {
    slug: 'cte',
    title: 'Is an energy that judges well easy to descend?',
    short: 'constrained-trace-ebm',
    period: 'July – November 2026',
    summary: [
      'Planning or reasoning as “descending an energy” is the framing of V-JEPA 2 and Navigation World Models. Here the energy scores the execution traces of small state machines against a temporal rule, and an exact symbolic checker knows the best repair, so every learned answer can be measured against the truth.',
    ],
    repo: 'https://github.com/faresZzz/constrained-trace-ebm',
    readMinutes: 5,
  },
];

export const bySlug = (slug: string) => {
  const p = research.find((r) => r.slug === slug);
  if (!p) throw new Error(`unknown project ${slug}`);
  return p;
};

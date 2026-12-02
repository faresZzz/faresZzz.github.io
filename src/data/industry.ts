// Industry version of the site (/industry/), same look as the research site (Carnet layout).
// Told for engineers, researchers and recruiters at companies: action verbs, results first, plain context.
// Strings marked "html" may contain <b> for company names; they are written here, never user input.

export const industryProfile = {
  resume: '/industry/Fares_Zaghouane_Resume.pdf',
  headline: 'I build machine learning for systems that <em>see and move</em>.',
  subline:
    'Machine learning research engineer (MSc EPFL). I take open problems from the first metric to a working model: video perception under a compute budget at <b>Nokia Bell Labs</b>, formal verification tooling at <b>Apple</b>, and world models that plan from images in my own research.',
  lookingFor:
    'I am looking for a team that builds machine learning for real systems, in robotics, autonomous driving or AI research, where getting the model right also means understanding the system it describes.',
};

export const capabilities = [
  {
    verb: 'See',
    title: 'Vision and video under a compute budget',
    html: 'At <b>Nokia Bell Labs</b>, I designed and built a video pipeline that finds what matters in each frame. There was no dataset and no metric to start from. The pipeline combines detection, optical flow and a fine-tuned vision-language model so that the heavy model runs on one frame in eight, an estimated 5× compute saving.',
  },
  {
    verb: 'Predict',
    title: 'Models of physical dynamics',
    html: 'My first degree is in computer science and electronics. In my own research I built and compared physics-structured predictors (Koopman, Hamiltonian) for world models, and a gradient-based planner that swings a pendulum up from camera images with a learned world model.',
  },
  {
    verb: 'Check',
    title: 'Systems that do what they must',
    html: 'At <b>Apple</b>, I built Python tooling that turns high-level specifications into formal checks for hardware designs. I kept the habit in machine learning: I write down what must hold, test on data the model never saw, and make sure each test fails on a deliberately broken version.',
  },
];

export const keyFigures = [
  { value: '2', label: 'industrial research internships, at Nokia Bell Labs and Apple' },
  { value: '~5×', label: 'estimated compute saving, versus running the semantic model on every frame' },
  { value: '12 games', label: 'about two hours of gameplay labeled automatically by a data engine I built' },
  { value: '25', label: 'reinforcement-learning algorithms implemented from scratch, up to Dreamer and MuZero' },
];

export const industryExperience = [
  {
    company: 'Nokia Bell Labs',
    location: 'Stuttgart, Germany',
    role: 'Research Intern (MSc thesis) · Focus-map prediction for cloud gaming',
    period: 'Aug 2025 - Feb 2026',
    plain:
      'Cloud gaming streams the game as video, and bandwidth is limited. The model predicts which parts of each frame matter to the player, so the encoder can spend its bits there.',
    bullets: [
      'Framed an open research problem, with no dataset and no success metric, as a trainable task; co-designed the training metric with my supervisor.',
      'Built the data engine on my own: fine-tuned a vision-language model on about 2,000 hand-annotated keyframes to label about two hours of gameplay automatically (12 games, 4 genres).',
      'Built the prediction pipeline (Grounding DINO, RAFT optical flow, lightweight correction network): the heavy model runs on one frame in eight, an estimated 5× compute saving, and the pipeline beats the motion-only and saliency-only baselines.',
      'Started from a JEPA-style predictor and dropped it under the latency, compute and data constraints; tested state-space models along the way.',
    ],
    team: 'Team of three: two research engineers and me.',
  },
  {
    company: 'Apple',
    location: 'Munich, Germany',
    role: 'Design Verification Research Intern · Formal verification of hardware',
    period: 'Oct 2022 - Jul 2023',
    plain:
      'A bug in a chip is very expensive to fix once it is manufactured, so designs are checked mathematically first. The project aimed to let engineers write those checks at a higher level than individual clock cycles.',
    bullets: [
      'Built a Python framework that turns finite-state-machine specifications into Verilog and SystemVerilog assertions for a model checker.',
      'Validated it on several industrial designs already verified by hand, with bugs injected on purpose.',
      'Modeled hardware behavior with event-based abstractions, so long-running processes can be checked without expanding every clock cycle.',
    ],
    team: 'A research project inside a 30-person design-verification team, carried out mainly by me, in a pair with an engineer who also supervised me, under my internship manager.',
  },
];

export const industryProjects = [
  {
    title: 'RL from Scratch',
    status: 'Public',
    plain: 'A reinforcement-learning library and course, written from the papers.',
    result:
      '25 algorithms on one shared runtime, from Q-learning to PPO, SAC, Dreamer and MuZero. On HalfCheetah-v5, SAC reaches about 10k return after about 1M steps (one seeded run).',
    stack: ['PyTorch', 'Reinforcement learning', 'World models', 'MuJoCo / Gymnasium'],
    link: 'https://github.com/faresZzz/RL_from_scratch',
  },
  {
    title: 'Machine Learning from Scratch',
    status: 'Public',
    plain: 'Machine learning rebuilt from a hand-written autograd engine up, as a course and a library.',
    result:
      '52 course notebooks and a 123-module scikit-learn-style library, from classical estimators to Transformers, state-space models, diffusion and optimal transport.',
    stack: ['Python', 'NumPy', 'PyTorch', 'Generative models'],
    link: 'https://github.com/faresZzz/machine_learning_from_scratch',
  },
  {
    title: 'Structured Latent Dynamics',
    status: 'Public',
    plain: 'Physics-shaped predictors for world models: can built-in laws of motion keep long-range forecasts on track?',
    result:
      'Built and compared Koopman-style and Hamiltonian predictors against a standard network on simulated mechanical systems. The learned friction term recovers the oscillators’ true friction within 5 %.',
    stack: ['JEPA world models', 'Dynamical systems', 'Controlled experiments'],
    link: 'https://github.com/faresZzz/structured-latent-dynamics',
  },
  {
    title: 'Constrained Trace EBM',
    status: 'Public',
    plain: 'A learned scoring model that checks whether a system’s execution follows a rule, and helps repair it when it does not.',
    result:
      'On 60 machines never seen in training, its verdict flips at exactly the right deadline for 98.6 % of traces, with every answer checked by an exact symbolic verifier.',
    stack: ['Energy-based models', 'Formal verification', 'Held-out evaluation'],
    link: 'https://github.com/faresZzz/constrained-trace-ebm',
  },
  {
    title: 'least-action-wm',
    status: 'Public',
    plain: 'Planning from pixels with a learned world model: swing a pendulum up and hold it, from images only.',
    result:
      'Reproduced a recent world-model paper from its code (11 of 12 key numbers), built a gradient-based planner, and traced each model’s planning failures to their cause.',
    stack: ['JEPA world models', 'Planning', 'PyTorch', 'Reproduction'],
    link: 'https://github.com/faresZzz/least-action-wm',
  },
  {
    title: 'GPT-2 from Scratch',
    status: 'Public',
    plain: 'A GPT-2-style language model written from the original papers.',
    result: 'Tokenization, causal multi-head attention, pretraining, generation and fine-tuning, in PyTorch.',
    stack: ['PyTorch', 'Transformers', 'Language models'],
    link: 'https://github.com/faresZzz/GPT-2_from_scratch',
  },
  {
    title: 'Stable Diffusion from Scratch',
    status: 'Public',
    plain: 'Latent diffusion rebuilt piece by piece, to see how it works.',
    result: 'VAE, CLIP-style text conditioning, U-Net denoiser and DDPM sampler, each traced back to its paper.',
    stack: ['PyTorch', 'Diffusion models', 'Computer vision'],
    link: 'https://github.com/faresZzz/Stable_Diffusion_from_scratch',
  },
];

export const industrySkills = [
  {
    category: 'Programming and tools',
    items: ['Python', 'PyTorch', 'NumPy', 'TensorFlow', 'Git', 'Linux', 'Jupyter'],
  },
  {
    category: 'AI and machine learning',
    items: ['Deep learning', 'Computer vision', 'Video understanding', 'Self-supervised learning', 'Transformers', 'Diffusion models', 'Reinforcement learning'],
  },
  {
    category: 'Models and systems',
    items: ['World models (JEPA)', 'State-space models (S4, Mamba)', 'Dynamical systems', 'Energy-based models', 'Vision-language model fine-tuning'],
  },
  {
    category: 'Verification and method',
    items: ['Formal verification', 'Model checking', 'Finite-state machines', 'SystemVerilog assertions', 'Controlled experiments and ablations', 'Bootstrap statistics'],
  },
];

export const industryEducation = [
  {
    school: 'EPFL',
    location: 'Lausanne, Switzerland',
    degree: 'MSc in Computer Science, Machine Learning specialization',
    period: '2023 - 2026',
  },
  {
    school: 'CPE Lyon',
    location: 'Lyon, France',
    degree: "Diplôme d'Ingénieur, Computer Science (Software Engineering & Big Data)",
    period: '2021 - 2026',
  },
];

// The three research projects, told for a company reader (shown with a figure on /industry/).
export const industryResearch = [
  {
    key: 'sld',
    title: 'Physics-aware forecasting models',
    problem: 'Learned models that forecast a physical system can drift away from it over long horizons.',
    built: 'Designed and compared four forecasting designs (a standard network, Koopman-style, Hamiltonian, and Hamiltonian with learned friction) with the same data and training budget on simulated mechanical systems, five seeds each.',
    result: 'No physics-shaped design that has to be learned beats the standard network yet; a design whose physics assumption is broken does clearly worse, and the friction model reads off the oscillators’ true friction within 5 %.',
    link: 'https://github.com/faresZzz/structured-latent-dynamics',
  },
  {
    key: 'least-action-wm',
    title: 'Planning motion from camera images',
    problem: 'Plan a pendulum swing-up from camera images with a learned world model: an 8-second plan with a motor too weak to lift it directly.',
    built: 'Reproduced a recent research model from its published code, wrote a gradient-based planner, and added diagnostics of how the model responds to actions.',
    result: 'The best standard world model holds the swing-up in 15 of 20 runs on average; the physics-structured one does not yet in my setup. Work in progress.',
    link: 'https://github.com/faresZzz/least-action-wm',
  },
  {
    key: 'cte',
    title: 'Checking and repairing system behaviour',
    problem: 'Tell whether a machine’s execution follows a timing rule, and repair it when it does not.',
    built: 'Trained a small energy-based scoring model, with an exact checker as ground truth and a repair search on top of the model.',
    result: 'On 60 machines never seen in training, as the rule is tightened or relaxed, its verdict changes at exactly the right deadline for 98.6 % of executions. Guided by the model, the repair search finds the shortest fix for 35 % of faulty executions so far, against 100 % when guided by the exact checker.',
    link: 'https://github.com/faresZzz/constrained-trace-ebm',
  },
];

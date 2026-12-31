export type Role = {
  role: string;
  org: string;
  orgHref?: string;
  dates: string;
};

export type Writing = {
  title: string;
  date: string;
  summary: string;
  href: string;
  kind: string;
  external?: boolean;
  action?: string;
  image?: { src: string; alt: string };
};

export const notesUrl = "https://eliassf73.github.io/diffusion-and-flow-models/";
export const seriesVideoUrl = "https://youtu.be/jkwg5HUIST4";
export const seriesPlaylistUrl = "https://www.youtube.com/playlist?list=PLevbemcX-rzk";
export const cvHref = "/docs/Elias_Firisa_CV.pdf";
export const saiUrl = "https://saitechhq.com/";

export const experience: Role[] = [
  { role: "AI Engineer", org: "SAI Technologies", orgHref: saiUrl, dates: "Sep 2025 – present" },
  { role: "Undergraduate Researcher", org: "U-AIM Lab, KAIST", orgHref: "https://sanctusfactory.com/u-aim/", dates: "Sep 2025 – Aug 2026" },
  { role: "ML Engineer Intern", org: "MolpaxBio", dates: "Jun – Sep 2025" },
  { role: "Research Intern", org: "Decision Brain Dynamics Lab, KAIST", orgHref: "https://raphe.kaist.ac.kr/", dates: "Dec 2024 – Jun 2025" },
  {
    role: "Research Intern",
    org: "WormLab, University of Leeds",
    orgHref: "http://wormlab.eu/",
    dates: "Jun – Aug 2024",
  },
  { role: "Undergraduate Researcher", org: "Brain-Machine Intelligence Lab, KAIST", orgHref: "https://aibrain.kaist.ac.kr/", dates: "Feb – Nov 2024" },
];

export const honors = [
  { title: "KAIST Scholarship, full tuition and stipend", year: "2022 – 2026" },
  { title: "KAIST Alumni Scholarship", year: "2024" },
  { title: "INSEO Engineering Scholarship", year: "2023" },
  { title: "1st place, Web3 Blockchain Competition", year: "2023" },
];

const github = "https://github.com/EliasSf73/";

export const featuredProjects = [
  {
    title: "Few-step image generation",
    category: "Generative modeling",
    summary: "We used flow matching and diffusion to generate images with one, two or four network evaluations.",
    href: github + "Flow-Based-Generative-Model-Simpsons-Dataset",
    joint: true,
  },
  {
    title: "Stress and neural oscillations",
    category: "Neuroscience",
    summary: "I used a Wilson-Cowan model to study how feedback delay, noise and external input affect cortical rhythms.",
    href: github + "Mathematical-modeling-project/tree/main/wilson-cowan-dynamics",
  },
  {
    title: "Variance-preserving diffusion",
    category: "Generative modeling",
    summary: "I implemented velocity prediction and explored how the number of DDIM sampling steps affects image generation.",
    href: github + "Variance-Preserving-Diffusion",
  },
];

export const projectArchive = [
  { title: "Computational neuroscience", category: "Neuroscience", summary: "Simulations of neuron models and synaptic plasticity, with analyses of spike trains and neural coding.", href: github + "computational-neuroscience-mini-projects" },
  { title: "Mathematical models of biological systems", category: "Biological modeling", summary: "Models of gene regulation, membrane dynamics and interactions between neural populations.", href: github + "Mathematical-modeling-project" },
  { title: "Machine learning algorithms from scratch", category: "Machine learning", summary: "Implementations of foundational machine learning algorithms.", href: github + "ML_DL_Algorithms_Implementation" },
  { title: "Object counting with YOLOv8", category: "Computer vision", summary: "A command-line tool for counting objects in images, videos and webcam feeds using OpenCV.", href: github + "Computer-Vision-Project" },
  { title: "Deep learning models", category: "Machine learning", summary: "Implementations of neural network architectures and generative models.", href: github + "Machine-Learning-Generative-Modeling" },
];

export const writings: Writing[] = [
  {
    title: "Why Log-Odds in the First Place?",
    date: "December 2026",
    summary: "From Bernoulli likelihood to the geometry of logistic regression.",
    href: "/blog/posts/logistic-regression",
    kind: "Technical essay",
    action: "Read the essay",
  },
  {
    title: "Diffusion and Flow Models, from Scratch",
    date: "2026",
    summary:
      "I start with probability and work through diffusion and flow matching with derivations, interactive figures and code.",
    href: notesUrl,
    kind: "Open notes",
    external: true,
    action: "Read the notes",
  },
  {
    title: "Study group recordings",
    date: "2026",
    summary:
      "Recorded discussions that follow the notes, with corrections in each video's description.",
    href: seriesPlaylistUrl,
    kind: "Video series",
    external: true,
    action: "Watch the playlist",
    image: {
      src: "/images/session-02-elbo.jpg",
      alt: "Session 2 slide deriving the evidence lower bound: log p(x) split into the ELBO and a KL divergence",
    },
  },
  {
    title: "Least Squares and Likelihood in Linear Regression",
    date: "June 2025",
    summary:
      "A note on linear regression from the least-squares and likelihood points of view.",
    href: "/blog/posts/slug",
    kind: "Technical essay",
    action: "Read the essay",
  },
];

export const contactLinks = [
  {
    label: "Email",
    value: "eliassfirisa@gmail.com",
    href: "mailto:eliassfirisa@gmail.com",
  },
  {
    label: "GitHub",
    value: "EliasSf73",
    href: "https://github.com/EliasSf73",
  },
  {
    label: "LinkedIn",
    value: "elias-firisa",
    href: "https://www.linkedin.com/in/elias-firisa-4ba178231/",
  },
];

/* Colour theme, set on <html>. "paper" is the light theme in globals.css; "dark" is the original palette. */
export const look: { theme: "dark" | "paper" } = { theme: "paper" };

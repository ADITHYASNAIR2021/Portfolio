export const siteUrl = "https://adithyasnair.vercel.app";
export const updated = "2026-12-21T15:18:15+05:30";
export const resumeUpdated = "2026-12-19T22:15:18+05:30";
export const profile = {
  name: "Adithya S Nair",
  role: "AI/ML Engineer & Researcher",
  description:
    "Adithya S Nair is an AI engineer and researcher from Kottayam, Kerala, India. His work includes medical imaging at Doctreen, SPARE and the VidyaPath study app.",
  email: "adithyasnair2021@gmail.com",
  github: "https://github.com/ADITHYASNAIR2021",
  linkedin: "https://www.linkedin.com/in/adithya-s-nair",
  huggingface: "https://huggingface.co/AdithyaSNair",
  resume: "/Adithya_S_Nair_Resume.pdf",
  image: "/images/adithya-headshot-v4.webp",
};

// Credited in the footer and in the site’s structured data.
export const studio = { name: "CodrantLabs", domain: "codrantlabs.in", url: "https://codrantlabs.in/" };

export const college = {
  name: "Amrita Vishwa Vidyapeetham",
  location: "Amritapuri campus · Kollam, Kerala",
  url: "https://www.amrita.edu/",
  programme: "Computer Science with Artificial Intelligence and Machine Learning",
  degrees: [
    {
      degree: "MTech",
      period: "Jul 2026 – present",
      detail:
        "I’m exploring how AI agents make decisions and how computer vision can help analyse medical images and tissue samples.",
    },
    {
      degree: "BTech",
      period: "Sep 2021 – Aug 2025",
      detail:
        "I graduated with a CGPA of 8.48/10 after studying machine learning, natural language processing and computer vision.",
    },
  ],
};
export const projects = [
  {
    slug: "vidyapath",
    name: "VidyaPath",
    logo: "vidyapath",
    highlight: "Chapter retrieval · Verified citations · Offline revision",
    category: "Education · Web app",
    period: "April 2026 – present",
    summary:
      "An AI study companion for CBSE Classes 10 and 12 that checks answers against textbooks and past papers.",
    url: "https://sreyas-vidyapath.vercel.app/",
    preview: "/images/vidyapath-preview.png",
    alt: "VidyaPath’s chapter notes, formula hub and board exam practice for Classes 10 and 12",
    stack: "Next.js, TypeScript, BM25, multilingual E5, Upstash Redis",
    intro:
      "When a student asks a question about a chapter, the tutor needs to know which class they’re in, which textbook they’re reading and where the answer came from. I built VidyaPath around those three details.",
    notes: [
      [
        "From a past paper to a revision plan",
        "I wanted the same app to help a student before and after a mock exam. A student can practise with a past paper, get feedback on answers, then use targeted flashcards and quizzes to revisit a difficult chapter.",
      ],
      [
        "Finding the right chapter",
        "I extract passages from approved textbooks and exam papers ahead of time, map them to the syllabus and ship compressed indexes with the app. A question starts a BM25 search within the student’s class, subject and chapter.",
      ],
      [
        "Checking the evidence",
        "The optional multilingual E5 service can find related passages even when the wording changes. I check that it’s searching the same textbook version and look up the returned IDs in VidyaPath’s own copy. If the service goes down, keyword search still works.",
      ],
      [
        "Keeping the tutor within budget",
        "I route tutoring, flashcards, quizzes and paper evaluation to different models. The app checks citations and output structure, then asks for a correction or tries another model if a check fails. A provider allowlist limits where student data can go, and Redis tracks a daily token budget.",
      ],
      [
        "Revising offline",
        "Students can open the study materials without an account. Once they install the app, they can revisit pages they’ve already opened even when they lose their connection.",
      ],
    ],
  },
  {
    slug: "malabar-coast",
    name: "Malabar Coast",
    logo: "malabar-coast",
    highlight: "Stripe checkout · Reservations · Live order dashboard",
    category: "Hospitality · Web platform",
    period: "June 2026 · CodrantLabs",
    summary: "Online ordering, table bookings and a live order dashboard for a restaurant in Scotland.",
    url: "https://www.malabarcoast.co.uk/",
    preview: "/images/malabar-coast-preview.png",
    alt: "The Malabar Coast website with its menu, ordering and table reservation options",
    stack: "TypeScript, PostgreSQL, Stripe, Sanity CMS",
    intro:
      "The same restaurant has to serve two very different people online. A customer wants to order dinner. Someone on the team needs to see that order come in while they’re already looking after a room full of guests.",
    notes: [
      [
        "Ordering and reservations",
        "Through my consulting work at CodrantLabs, I worked on the restaurant’s online ordering flow, Stripe payments and table reservations. A guest can browse the menu and decide whether to order or book a table.",
      ],
      [
        "From scoping to delivery",
        "At CodrantLabs I worked on the technical scope as well as delivery. That meant planning how the public ordering site, the staff portal and the content the team manages in Sanity would fit together.",
      ],
      [
        "After checkout",
        "I worked on a role-based admin portal where the restaurant team receives order updates in real time. That gave staff a place to handle orders separately from the public website.",
      ],
      [
        "Keeping the site current",
        "My work also covered Sanity CMS and technical SEO. The restaurant can maintain site content through the CMS while customers find the public pages through search.",
      ],
    ],
  },
  {
    slug: "mitti-mitra",
    name: "Mitti Mitra",
    highlight: "Photo analysis · Crop suggestions · Local scan history",
    category: "Agriculture · Android",
    period: "December 2025 – March 2026",
    summary:
      "An Android prototype that turns a soil photo into crop suggestions and saves past scans offline.",
    stack: "Android Studio, Gemini Vision, Hugging Face Transformers, Groq",
    intro:
      "A farmer standing in a field may have a camera and an unreliable data connection. I built Mitti Mitra so the results of an earlier scan are still there when the connection drops.",
    notes: [
      [
        "Starting with a photo",
        "The native Android app sends a photo for analysis. I wanted the first step to be as simple as taking a picture in the field.",
      ],
      [
        "Making the result useful",
        "The result pairs a likely soil type with crop suggestions. I kept the language tentative because a photo can’t measure nutrient levels the way a soil test can.",
      ],
      [
        "Splitting the work across models",
        "I used Gemini Vision to describe the visible soil and plants, pretrained models from Hugging Face for image analysis, and Groq to generate an explanation. That let me combine the visual predictions with data from other services before presenting a suggestion.",
      ],
      [
        "What stays on the phone",
        "New analysis needs a connection. I saved past scans and their results on the device so a farmer can look back at earlier suggestions without repeating the request.",
      ],
    ],
  },
];

export const research = {
  title: "SPARE",
  fullTitle: "Single-view Parameter-efficient Adapter for Radiology Reporting",
  status: "Accepted at PCCDA 2026 (Springer)",
  summary:
    "We connected a RAD-DINO image encoder to BioGPT to generate reports from a single frontal chest X-ray. With LoRA and a small alignment adapter, we trained 4.1 million parameters, 98% fewer than full fine-tuning.",
  result:
    "Training took eight hours on one 40 GB A100. Using 0.8% of the MIMIC-CXR training data, SPARE scored 79.0 BERTScore F1, or 93.6% of MAIRA-2’s score in this comparison.",
};

export const experience = [
  {
    period: "Jun 2026",
    role: "AI Consultant",
    company: "CodrantLabs",
    logo: "codrantlabs",
    url: "https://codrantlabs.in/",
    brief:
      "I helped Malabar Coast in Scotland take bookings and payments online and built a live order dashboard for staff.",
    note: "I worked on technical scoping and delivery for Malabar Coast, from Stripe payments and reservations to the restaurant team’s live order dashboard.",
  },
  {
    period: "Jun 2025 – May 2026",
    role: "AI Engineer",
    company: "Doctreen",
    logo: "doctreen",
    url: "https://www.doctreen.com/",
    brief:
      "I worked remotely with the Montpellier team on reporting across 10+ imaging modalities. A new data format cut token use by nearly 40%.",
    note: "I built medical reporting services with FastAPI and Docker, and DICOM pipelines for 10+ imaging modalities. The imaging pipelines reached over 85% accuracy against radiologist-derived labels. A new serialisation format cut LLM token use by nearly 40%. I also acted as product manager on proof-of-concept work.",
  },
  {
    period: "Jan – Jun 2025",
    role: "AI Research Intern",
    company: "Doctreen",
    logo: "doctreen",
    url: "https://www.doctreen.com/",
    brief:
      "I compared language models at each stage of radiology report generation and added input checks to the pipeline.",
    note: "I compared language models in parallel at each stage of report generation to see where their answers diverged. I also added input validation and guardrails against prompt injection.",
  },
];

export const smallerBuilds = [
  ["2025", "Namude Yatra", "A multi-agent travel planner with maps and a chat for changing the itinerary."],
  ["2024", "OptiHire", "A tool for comparing a résumé with a job description and tracking applications."],
  [
    "2024",
    "Inventory optimisation",
    "An experiment comparing a deep Q-network with a fixed reorder policy on simulated demand.",
  ],
];

export const skillGroups = [
  [
    "AI & research",
    "PyTorch, Hugging Face, LoRA, RAG, LangGraph, MCP, FAISS, Chroma, vision-language models and LLM evaluation",
  ],
  [
    "Engineering",
    "Python, SQL, FastAPI, TypeScript, React, Next.js, Android Studio, PostgreSQL and Supabase",
  ],
  ["Delivery", "Docker, PyTest, GitHub Actions, MLflow, AWS, Vercel, Redis and n8n"],
  [
    "Product",
    "Technical consulting, solution architecture, requirements, project estimation, mentoring and delivery management",
  ],
];

export const faq = [
  { id: "faq-identity", question: "Who is Adithya S Nair?", answer: profile.description },
  {
    id: "faq-education",
    question: "Where did you study computer science?",
    answer:
      "I earned my BTech at Amrita Vishwa Vidyapeetham’s Amritapuri campus in 2025. I returned in July 2026 for my MTech in computer science with a focus on AI and machine learning.",
  },
  {
    id: "faq-experience",
    question: "What did you work on at Doctreen and CodrantLabs?",
    answer:
      "At Doctreen, I worked on medical imaging and radiology reports as an AI research intern and then an AI engineer. As an AI consultant at CodrantLabs, I helped build Malabar Coast’s ordering and reservation platform.",
  },
  {
    id: "faq-availability",
    question: "What can we work on together?",
    answer:
      "I’m open to AI engineering roles, consulting projects and research collaborations. I’m especially interested in medical imaging, retrieval systems and ways to evaluate AI agents.",
  },
  {
    id: "faq-location",
    question: "Where are you based?",
    answer:
      "I’m from Kottayam, Kerala, India, and study at Amrita’s Amritapuri campus. I’ve worked remotely with Doctreen in Montpellier, France. I speak Malayalam, English and Hindi.",
  },
  {
    id: "faq-production-systems",
    question: "Which projects can I try?",
    answer:
      "VidyaPath’s CBSE study tools and the Malabar Coast restaurant website are public. Both project pages link to the live sites. Mitti Mitra is an Android prototype.",
  },
  {
    id: "faq-research",
    question: "Has the SPARE paper been published?",
    answer:
      "I co-authored SPARE, a paper on generating reports from a single chest X-ray. It’s been accepted at PCCDA 2026 (Springer). I don’t have a publication link to share yet.",
  },
];

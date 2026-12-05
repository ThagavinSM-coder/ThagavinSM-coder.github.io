/**
 * Centralized Portfolio Data Configuration
 * ----------------------------------------
 * Edit this file to update personal info, contact links, projects,
 * skills, research interests, photography gallery, and achievements.
 *
 * Rules followed:
 * - Leave contact URLs/email/resume path as empty strings ("") until real
 *   values are ready. The UI automatically hides unconfigured links.
 * - Keep achievements as [] until genuine achievements or certifications
 *   are added; the section stays hidden while empty.
 */

window.PORTFOLIO_DATA = {
  meta: {
    siteTitle: "Thagavin S M — Developer & Computer Science Student",
    description:
      "Personal portfolio of Thagavin S M, a B.Tech Computer Science and Engineering student at SIMATS Engineering exploring AI, machine learning, cybersecurity, and software systems.",
    themeStorageKey: "thagavin-portfolio-theme"
  },

  profile: {
    name: "Thagavin S M",
    monogram: "TSM",
    identity: "Developer. Innovator. Curious Mind.",
    tagline: "Turning curiosity into code and ideas into systems.",
    intro:
      "I am a B.Tech Computer Science and Engineering student at SIMATS Engineering focused on building practical software systems, exploring artificial intelligence and cybersecurity fundamentals, and approaching complex engineering problems with clarity and discipline.",
    location: "India",
    education: {
      degree: "B.Tech in Artificial Intelligence and Data Science",
      institution: "SIMATS Engineering",
      status: "Undergraduate Engineering Student"
    },
    profileImage: {
      // Example: "assets/images/profile/portrait.jpg"
      src: "assets/icons/Thagavin_SM_profile.jpg",
      alt: "Portrait of Thagavin S M"
    },
    resume: {
      // Example: "assets/resume/Thagavin_SM_Resume.pdf"
      path: "",
      downloadFileName: "Thagavin_SM_Resume.pdf"
    }
  },

  contact: {
    // Populate with real details when ready. Empty values remain hidden in the UI.
    email: "sthagvin20008@gmail.com",
    github: "https://github.com/ThagavinSM-coder", 
    linkedin: ""
  },

  about: {
    headline: "Engineering curiosity grounded in systems, security, and intelligence.",
    paragraphs: [
      "As a Computer Science and Engineering undergraduate at SIMATS Engineering, I enjoy bridging theoretical foundations with working prototypes—whether modeling transaction anomalies, verifying cryptographic file integrity, or simulating probabilistic load distribution.",
      "My interests span software engineering, artificial intelligence, machine learning, cybersecurity, cloud computing, algorithm design, and research-oriented development. Rather than treating technologies as isolated buzzwords, I focus on understanding how systems behave under constraints and how clean architecture makes solutions reliable and explainable."
    ],
    highlights: [
      {
        label: "Academic Track",
        value: "B.Tech AI&DS",
        detail: "SIMATS Engineering"
      },
      {
        label: "Core Focus",
        value: "Systems & AI",
        detail: "Explainable ML, Security & Algorithms"
      },
      {
        label: "Approach",
        value: "Prototype-Driven",
        detail: "Iterative, measurable, code-first exploration"
      }
    ],
    focusAreas: [
      "Artificial Intelligence",
      "Machine Learning",
      "Cybersecurity",
      "Software Engineering",
      "Cloud Computing",
      "Algorithm Design",
      "Research & Development"
    ]
  },

  projects: [
    {
      id: "neurotrace",
      name: "NEUROTRACE",
      subtitle: "AI-Driven Financial Fraud Detection and Transaction Behaviour Intelligence System",
      category: "AI & ML",
      status: "Prototype (Synthetic Data)",
      shortDescription:
        "A machine learning prototype that explores transaction behaviour and structured transaction reference-code patterns to identify suspicious financial activity.",
      problemStatement:
        "Rule-only fraud filters struggle with evolving transaction patterns, while opaque black-box classifiers make it difficult for analysts to understand why a specific transaction was flagged.",
      proposedSolution:
        "Combines anomaly detection (Isolation Forest), gradient-boosted classification (XGBoost), and RuleFit-style interpretable rules with reference-code similarity checks inside an interactive browser dashboard supporting runtime transaction evaluation.",
      technologies: [
        "Python",
        "RuleFit-style classification",
        "XGBoost",
        "Isolation Forest",
        "HTML",
        "CSS",
        "JavaScript",
        "CSV datasets"
      ],
      features: [
        "Transaction behaviour analysis across structured feature sets",
        "Reference-code similarity analysis for pattern inspection",
        "Suspicious transaction identification with risk scoring",
        "Interactive transaction dashboard for inspection",
        "Runtime transaction input for live prototype testing",
        "Explainable classification rules alongside ensemble scores"
      ],
      implementationNote:
        "Academic and exploratory prototype built using synthetic CSV transaction datasets—not a production banking or financial compliance system.",
      screenshot: {
        // Example: "assets/images/projects/neurotrace.png"
        src: "",
        alt: "NEUROTRACE transaction intelligence dashboard preview",
        caption: "Dashboard preview pending project screenshot in assets/images/projects/"
      },
      githubUrl: "",
      liveUrl: ""
    },
    {
      id: "digital-forensics-integrity",
      name: "Digital Forensics and File Integrity Verification System",
      subtitle: "Cryptographic Evidence Management & Integrity Verification",
      category: "Cybersecurity",
      status: "Core Prototype & Security Design",
      shortDescription:
        "A C++-based digital evidence management and cryptographic file integrity verification system.",
      problemStatement:
        "Digital evidence requires verifiable chain-of-custody guarantees so any unauthorized modification or tampering of stored artifacts is immediately detectable.",
      proposedSolution:
        "Generates cryptographic SHA-256 digests via OpenSSL upon evidence intake, pairs records with system-generated case and evidence identifiers, and outlines a compartmentalized access architecture.",
      technologies: [
        "C++",
        "SHA-256",
        "OpenSSL",
        "Database management",
        "HTML",
        "CSS",
        "JavaScript"
      ],
      implementedFeatures: [
        "Automatic SHA-256 evidence hash generation using OpenSSL",
        "Cryptographic file integrity verification against stored digests",
        "System-generated evidence and case identifiers"
      ],
      proposedFeatures: [
        "Role-based access control across system operators",
        "Separation of raw evidence storage and database access",
        "Multi-authority approval workflow for sensitive actions",
        "Protected evidence records and tamper-evident audit logs"
      ],
      implementationNote:
        "Core cryptographic hashing, verification, and identifier generation are separated above from proposed architectural security controls whose full enforcement status is in design/validation.",
      screenshot: {
        src: "",
        alt: "Digital Forensics and File Integrity Verification System preview",
        caption: "Screenshot placeholder — add capture to assets/images/projects/"
      },
      githubUrl: "",
      liveUrl: ""
    },
    {
      id: "cloud-load-balancing",
      name: "Cloud Load Balancing Simulation",
      subtitle: "Uniform Distribution-Based Simulation of Randomized Load Balancing in Cloud Servers",
      category: "Systems & Cloud",
      status: "Simulation Prototype",
      shortDescription:
        "A probabilistic simulation and interactive dashboard modeling randomized server request allocation under uniform distributions.",
      problemStatement:
        "Understanding how randomized load-distribution strategies behave across varying server counts and request volumes requires observable, repeatable experiments.",
      proposedSolution:
        "Implements uniform distribution-based request routing in Python with FastAPI, paired with an interactive web interface to inspect per-server load variance and comparative allocation metrics.",
      technologies: [
        "Python",
        "FastAPI",
        "Probability & Statistics",
        "HTML",
        "CSS",
        "JavaScript"
      ],
      features: [
        "Randomized server allocation engine",
        "Uniform distribution-based simulation modeling",
        "Server workload visualization across simulated nodes",
        "Statistical performance and distribution analysis",
        "Interactive simulation dashboard for parameter tuning"
      ],
      implementationNote:
        "Controlled software simulation designed for algorithmic and statistical observation rather than live cloud cluster orchestration.",
      screenshot: {
        src: "",
        alt: "Cloud Load Balancing Simulation dashboard preview",
        caption: "Screenshot placeholder — add capture to assets/images/projects/"
      },
      githubUrl: "",
      liveUrl: ""
    },
    {
      id: "smart-parking-system",
      name: "Smart Parking System",
      subtitle: "Object-Oriented Multi-Floor Allocation & Duration Estimation",
      category: "Algorithms & OOP",
      status: "Completed Academic Project",
      shortDescription:
        "A Java-based parking management system exploring intelligent parking allocation and duration estimation.",
      problemStatement:
        "Managing multi-floor parking availability manually leads to inefficient slot utilization and lack of structured entry/exit tracking.",
      proposedSolution:
        "Models floors, zones, and slots using clean Java object-oriented abstractions and data structures to automate slot assignment, vehicle tracking, and duration estimation.",
      technologies: [
        "Java",
        "Object-Oriented Programming",
        "Data Structures"
      ],
      features: [
        "Structured parking slot allocation and release management",
        "Active vehicle tracking across entry and exit states",
        "Multi-floor parking layout representation",
        "Parking duration estimation logic"
      ],
      implementationNote: "",
      screenshot: {
        src: "",
        alt: "Smart Parking System architecture preview",
        caption: "Screenshot placeholder — add capture to assets/images/projects/"
      },
      githubUrl: "",
      liveUrl: ""
    },
    {
      id: "campus-route-optimization",
      name: "Campus Route Optimization",
      subtitle: "Graph-Based Shortest-Path Navigation System",
      category: "Algorithms & OOP",
      status: "Completed Academic Project",
      shortDescription:
        "A campus navigation project using Dijkstra's shortest-path algorithm backed by relational graph data.",
      problemStatement:
        "Navigating multi-building campuses efficiently requires structured path modeling across interconnected walkways and landmarks.",
      proposedSolution:
        "Stores campus nodes and weighted edges in MySQL and applies Dijkstra's algorithm in Python to compute optimal routes between selected locations.",
      technologies: [
        "Python",
        "MySQL",
        "Graph Algorithms"
      ],
      features: [
        "Structured campus location and path representation",
        "Shortest-path calculation using Dijkstra's algorithm",
        "Route optimization between origin and destination nodes"
      ],
      implementationNote: "",
      screenshot: {
        src: "",
        alt: "Campus Route Optimization graph preview",
        caption: "Screenshot placeholder — add capture to assets/images/projects/"
      },
      githubUrl: "",
      liveUrl: ""
    }
  ],

  skills: [
    {
      category: "Programming Languages",
      items: ["C", "C++", "Java", "Python"]
    },
    {
      category: "Web Development",
      items: ["HTML", "CSS", "JavaScript"]
    },
    {
      category: "Artificial Intelligence",
      items: [
        "Machine Learning",
        "Classification",
        "Anomaly Detection",
        "Explainable AI"
      ]
    },
    {
      category: "Databases",
      items: ["MySQL", "SQLite"]
    },
    {
      category: "Cybersecurity",
      items: [
        "Cryptographic Hashing",
        "File Integrity Verification",
        "Access Control"
      ]
    },
    {
      category: "Tools",
      items: [
        "VS Code",
        "Git",
        "GitHub",
        "SPSS",
        "Cisco Packet Tracer",
        "Wireshark"
      ]
    }
  ],

  research: [
    {
      title: "Neuro-Symbolic Artificial Intelligence",
      area: "AI Foundations",
      summary:
        "Exploring how symbolic rule structures can complement statistical neural and ensemble models to improve reasoning clarity."
    },
    {
      title: "Explainable Machine Learning",
      area: "Interpretability",
      summary:
        "Studying human-readable decision boundaries and rule extraction techniques so model predictions can be audited and understood."
    },
    {
      title: "Financial Fraud Detection",
      area: "Applied ML",
      summary:
        "Investigating transaction sequence behaviour, anomaly scoring, and structured identifier patterns on synthetic datasets."
    },
    {
      title: "Digital Evidence Security",
      area: "Cybersecurity",
      summary:
        "Examining cryptographic hashing, integrity verification workflows, and access separation models for forensic artifacts."
    },
    {
      title: "Probabilistic Cloud Computing",
      area: "Distributed Systems",
      summary:
        "Analyzing randomized resource allocation, uniform distribution behaviour, and workload balance under simulated demand."
    },
    {
      title: "Algorithm Optimization",
      area: "Computer Science",
      summary:
        "Refining graph traversal, data structure selection, and time-space tradeoffs for practical problem solving."
    }
  ],

  beyondCode: {
    intro:
      "Outside software engineering and academic study, visual observation and narrative craft shape how I think about design, patience, and systems.",
    interests: [
      {
        title: "Photography",
        description: "Capturing quiet compositions, light transitions, and everyday geometry."
      },
      {
        title: "Sky & Landscape Photography",
        description: "Observing shifting horizons, cloud formations, and natural color palettes."
      },
      {
        title: "Anime & Storytelling",
        description: "Appreciating layered world-building, pacing, and character-driven narratives."
      },
      {
        title: "Creative Thinking",
        description: "Connecting cross-disciplinary ideas into structured technical concepts."
      },
      {
        title: "Exploring New Technologies",
        description: "Experimenting with emerging tools, architectures, and engineering workflows."
      }
    ],
    // Add real photos inside assets/images/photography/ and list them here:
    // { src: "assets/images/photography/evening-sky.jpg", title: "Evening Horizon", category: "Sky", caption: "Shot at dusk" }
    gallery: [
      {
        src: "assets/images/photography/PIC_1.jpg",
        title: "Sky Study I",
        category: "Sky & Atmosphere",
        caption: "Gallery slot ready — add image path in js/data.js"
      },
      {
        src: "assets/images/photography/pic_2.jpg",
        title: "Landscape Frame II",
        category: "Landscape",
        caption: "Gallery slot ready — add image path in js/data.js"
      },
      {
        src: "assets/images/photography/pic_3.jpg",
        title: "Light & Horizon III",
        category: "Photography",
        caption: "Gallery slot ready — add image path in js/data.js"
      }
    ]
  },

  // Keep empty [] until genuine achievements or certifications are added.
  // Example entry:
  // {
  //   title: "Certification or Achievement Title",
  //   issuer: "Issuing Organization",
  //   date: "2026",
  //   description: "Concise factual summary.",
  //   credentialUrl: ""
  // }
  achievements: []
};

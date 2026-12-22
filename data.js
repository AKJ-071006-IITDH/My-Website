/* ============================================================
   EDIT ME — this is the only file you need to touch.
   Everything on the site is generated from the objects below.
   Save the file, refresh index.html, and your changes appear.
   ============================================================ */

const SITE_DATA = {

  // ---- 1. Profile -------------------------------------------------
  profile: {
    name: "Aayush Kumar Jha",
    tagline: "B.Tech, Mathematics & Computing — IIT Dharwad · CGPA 9.26",
    location: "Dharwad, Karnataka · Home: Bokaro Steel City, India",
    photo: "profile.jpg",
    abstract:
      "I'm a pre-final year B.Tech student in Mathematics and Computing at IIT " +
      "Dharwad, fascinated by the mathematics underneath machine learning and AI. " +
      "I've co-authored research on quantum-secured networking presented at IEEE " +
      "HiPC 2025, and I currently do undergraduate research in multilingual NLP " +
      "(multi-teacher knowledge distillation for legal retrieval, and low-resource " +
      "machine translation), speech and audio systems (a self-improving speech " +
      "captioner and TTS built for Inter IIT Tech Meet 15.0), and computer vision " +
      "work like satellite image super-resolution — while strengthening my core CS " +
      "fundamentals in computer architecture and operating systems.",
    // Optional — link to a PDF resume. Leave as "" to hide the button.
    resumeUrl: "Resume_Research.pdf",
  },

  // ---- 2. Contact links --------------------------------------------
  links: [
    { icon: "github",   label: "GitHub",   value: "github.com/AKJ-071006-IITDH",                 url: "https://github.com/AKJ-071006-IITDH" },
    { icon: "linkedin", label: "LinkedIn", value: "linkedin.com/in/aayush-kumar-jha-ab3b28306",   url: "https://www.linkedin.com/in/aayush-kumar-jha-ab3b28306/" },
    { icon: "leetcode", label: "LeetCode", value: "leetcode.com/u/AKJ071006IITDH",                url: "https://leetcode.com/u/AKJ071006IITDH/" },
    { icon: "mail",     label: "Email",    value: "aayushkumarjha.071006@gmail.com",              url: "mailto:aayushkumarjha.071006@gmail.com" },
    { icon: "mail",     label: "Institute Email", value: "mc24bt004@iitdh.ac.in",                 url: "mailto:mc24bt004@iitdh.ac.in" },
    { icon: "link",     label: "Phone",    value: "+91 9942685272",                               url: "tel:+919942685272" },
  ],

  // ---- 3. Skills ------------------------------------------------
  skillGroups: [
    {
      group: "Languages",
      items: ["Python", "Java", "C", "Bash", "LaTeX"],
    },
    {
      group: "ML / DL & Research Frameworks",
      items: ["PyTorch", "TensorFlow", "Sentence Transformers", "Hugging Face (Transformers, PEFT)", "OpenCV", "Scikit-learn", "NumPy", "Pandas", "Matplotlib", "FastAPI"],
    },
    {
      group: "Core Domains",
      items: ["Deep Learning", "Natural Language Processing", "Computer Vision", "Computer Architecture", "Operating Systems", "Post-Quantum Cryptography", "Data Structures & Algorithms", "Graph Theory"],
    },
    {
      group: "Tools",
      items: ["Git", "Docker", "Linux / WSL", "VS Code"],
    },
  ],

  // ---- 4. Projects --------------------------------------------------
  // status: "active" | "complete"
  projects: [
    {
      title: "RECAP: Self-Improving Speech Captioner & TTS (Inter IIT Tech Meet 15.0)",
      domain: "Speech & Audio",
      status: "complete",
      description: "Team 7532, Rime problem statement at Inter IIT Tech Meet 15.0. Co-built a closed loop where a captioner (Qwen3-Omni-30B + LoRA) labels real Hindi and Tamil speech and a TTS model (Indic Parler-TTS) renders its captions, with a fixed signal-measurement judge splitting each error into captioner and generator parts. Reward-aware preference optimization (RPO) raised captioner score on real speech by +0.16 (Hindi) and +0.28 (Tamil) and cut TTS attribute errors by 58%, the only method that lowered both errors and CER. Added rule- and DSP-based inference steps and 95% CI checkpoint gating; blind listeners rated naturalness 1.48→1.89 (Hindi) and 1.52→2.22 (Tamil) on a 0–3 scale.",
      stack: ["PyTorch", "vLLM", "Qwen3-Omni-30B-A3B", "Indic Parler-TTS", "LoRA", "Preference Optimization", "DSP"],
      github: "https://github.com/AKJ-071006-IITDH/RECAP",
      demo: "",
    },
    {
      title: "Multilingual Legal Article Retrieval via Multi-Teacher Knowledge Distillation",
      domain: "Research",
      status: "active",
      description: "Undergraduate research at IIT Dharwad: a multi-teacher distillation framework compressing six language-specific legal retrievers (Dutch, English, Finnish, French, Italian, Spanish) into a single multilingual mBERT student over a 27,942-article corpus. Re-engineered the pipeline with gradient caching and length-bucketed batching, cutting peak VRAM from 140 GB to 24 GB and step time from 5 min to 4 sec on an NVIDIA H200. Benchmarked six baselines (MILCO, MIMO, Relational KD, Kendall's τ KD, ColBERT, jina-embeddings-v4); the student retains ~97% of the teachers' Recall@500 using one model instead of six.",
      stack: ["PyTorch", "Sentence-Transformers", "mBERT", "Knowledge Distillation"],
      github: "",
      demo: "",
    },
    {
      title: "Satellite Imagery Super-Resolution (SIH 2026)",
      domain: "Machine Learning",
      status: "complete",
      description: "End-to-end 4× super-resolution pipeline for 4-band (RGB+NIR) Sentinel-2 imagery across 54 tiles (9 Indian regions, 6 seasons), using Wald-protocol pairs and a 6.2M-parameter CBAM-RRDBNet trained with an NDVI-preserving loss. Disjoint regional splits eliminate train/test leakage; reaches 37.73 dB PSNR, 0.889 SSIM and 2.87° SAM (+3.96 dB and 47% lower spectral error than bicubic) on 408 test crops, while a discriminator-throttled, EMA-stabilized PatchGAN variant cuts LPIPS by 72%. Adds MC-Dropout uncertainty maps and a FastAPI + SQLite dashboard with an LR/SR/GT split-viewer, running at 0.17 s per 100 km² on a 6 GB GPU.",
      stack: ["Python", "PyTorch", "FastAPI", "SQLite", "Sentinel Hub API"],
      github: "https://github.com/AKJ-071006-IITDH/SIH26142-satellite-SR",
      demo: "",
    },
    {
      title: "Underwater Image Enhancement (CNN Autoencoder)",
      domain: "Computer Vision",
      status: "complete",
      description: "A convolutional autoencoder with skip connections that restores color and clarity in underwater images, trained on 712 raw-reference pairs. Reached 18.96 dB mean PSNR and 0.82 mean SSIM on 178 held-out test images with a ~3.5M-parameter model, using AdamW, Huber loss, and a ReduceLROnPlateau scheduler.",
      stack: ["Python", "TensorFlow", "OpenCV"],
      github: "https://github.com/AKJ-071006-IITDH/UnderWater-Image-Enhancement-using-CNN",
      demo: "",
    },
    {
      title: "Low-Resource NMT: English ↔ Manipuri",
      domain: "Research",
      status: "complete",
      description: "Undergraduate research at IIT Dharwad: fine-tuned 1.1B and 4.3B parameter multilingual models (IndicTrans2, Sarvam) for low-resource English–Manipuri translation using LoRA and DoRA adapters on an RTX 6000 Ada GPU, achieving 51.55 BLEU. Built an end-to-end experimentation pipeline covering corpus deduplication, leakage-free splitting, and multi-metric evaluation (sacreBLEU, chrF++), scaled the training corpus ~2.8× via iterative back-translation, and ran ablations on Seq2Seq vs. CausalLM architectures.",
      stack: ["PyTorch", "Hugging Face PEFT", "IndicTrans2", "Sarvam"],
      github: "",
      demo: "",
    },
    {
      title: "You_Look_Only_Once_Codebase",
      domain: "Computer Vision",
      status: "active",
      description: "Custom YOLO object detection models engineered and deployed via Python. Manages end-to-end data pipelines with CVAT.ai labeling and Roboflow dataset integration, with models deployed and evaluated locally.",
      stack: ["Python"],
      github: "https://github.com/AKJ-071006-IITDH/You_Look_Only_Once_Codebase",
      demo: "",
    },
    {
      title: "ToyRISC Processor Simulator",
      domain: "Computer Architecture",
      status: "complete",
      description: "A cycle-accurate simulator for a custom ToyRISC instruction set, built as a multi-lab Computer Architecture project. Implements instruction fetch-decode-execute, a register file, and memory access, with the ISA progressively extended across six iterations and validated against expected register/memory states.",
      stack: ["Java"],
      github: "https://github.com/AKJ-071006-IITDH/ToyRISC_Processor_Simulator",
      demo: "",
    },
    {
      title: "A2A TALENTVector",
      domain: "AI Agents",
      status: "complete",
      description: "An autonomous talent-sourcing system built at the Nasiko AI Agent Buildathon, using the Google A2A Protocol and JSON-RPC 2.0 with OAuth-based email and profile access. Includes a log-normalized multi-metric scoring engine to rank developers and an automated GPT-4o data parsing pipeline.",
      stack: ["Python", "GPT-4o", "OAuth"],
      github: "https://github.com/AKJ-071006-IITDH/A2A_TALENTVector-Core",
      demo: "",
    },
    {
      title: "Data_Structures_and_Algorithms_Codebase_Java",
      domain: "DSA",
      status: "active",
      description: "A complete, self-authored repository of fundamental and advanced data structure and algorithm implementations, written entirely in Java.",
      stack: ["Java"],
      github: "https://github.com/AKJ-071006-IITDH/Data_Structures_and_Algorithms_Codebase_Java",
      demo: "",
    },

    /* Copy the block below to add a brand-new project card:

    {
      title: "Project Name",
      domain: "Category shown as the tag",
      status: "active",           // or "complete"
      description: "One or two sentences on what it does.",
      stack: ["Tech", "Stack"],
      github: "https://github.com/you/repo",
      demo: "",                   // live link, or "" to hide the button
    },

    */
  ],

  // ---- 5. Experience (shown as a timeline) --------------------------
  experience: [
    {
      role: "Contingent Member",
      org: "Inter IIT Tech Meet 15.0, IIT Dharwad Contingent",
      period: "Dec 2026",
      location: "IIT Guwahati, Assam",
      description: "Rime high-prep problem statement, Track 2; co-presented results to the judges.",
    },
    {
      role: "Student Mentor",
      org: "Student Mentorship Program, IIT Dharwad",
      period: "Jul 2025 — May 2026",
      location: "Dharwad",
      description: "Mentored incoming first-year undergraduates in foundational mathematics, programming, and academic transition, including regular group sessions.",
    },
    {
      role: "Member — Software & Mechanical Team",
      org: "Robotics Club, IIT Dharwad",
      period: "Sep 2024 — May 2026",
      location: "Dharwad",
      description: "Developed ROS-based autonomous navigation and SLAM (Simultaneous Localization and Mapping) modules alongside mechanical prototyping for mobile robotics.",
    },
  ],

  // ---- 6. Education ---------------------------------------------------
  education: [
    {
      school: "Indian Institute of Technology, Dharwad",
      degree: "B.Tech, Mathematics and Computing — CGPA 9.26/10",
      period: "Aug 2024 — Jul 2028",
      description: "Coursework: Machine Learning, Deep Learning, AI, NLP, Data Structures & Algorithms, Linear Algebra, Probability Theory & Data Analysis, Stochastic Processes, Graph Theory, Computer Architecture, Operating Systems.",
    },
    {
      school: "St. Xavier's School, Bokaro",
      degree: "",
      period: "2011-2024",
    },
  ],

  // ---- 7. Publications ------------------------------------------------
  publications: [
    {
      title: "Cryptographic Collapse Forecasting: A Strategic Shift to Quantum Security",
      role: "Co-Author",
      venue: "32nd IEEE International Conference on High Performance Computing, Data, and Analytics (HiPC 2025)",
      period: "Sep — Dec 2025",
      description: "Investigated quantum-resilient communication protocols and Post-Quantum Cryptography (PQC) / QKD integration within O-RAN architectures alongside FutureG Labs at IIT Dharwad. Modeled cryptographic vulnerability timelines against quantum cryptanalysis and presented peer-reviewed findings as a poster at HiPC 2025 in Hyderabad.",
      url: "https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=11459252",
    },

    /* Copy this block to add a new publication:

    {
      title: "Paper title",
      role: "Co-Author",            // or "Author", "Lead Author", etc.
      venue: "Conference or journal name",
      period: "Month Year",
      description: "One or two sentences on the work.",
      url: "https://link-to-paper",  // or "" to hide the link
    },

    */
  ],

  // ---- 8. Achievements --------------------------------------------------
  achievements: [
    "Represented IIT Dharwad at Inter IIT Tech Meet 15.0 (Rime high-prep PS, Track 2) and co-presented results to the judges.",
    "Maintained a 9.26 CGPA in the Mathematics and Computing department at IIT Dharwad.",
    "Built and shipped an autonomous agent at the Nasiko AI Agent Buildathon.",

    // Add a new one anytime — just add another quoted line above, separated by a comma.
  ],
};

/**
 * CENTRALIZED PORTFOLIO CONTENT
 * Update any array item or link here to reflect changes automatically across the UI.
 */
const PORTFOLIO_DATA = {
  folders: {
    academicProjects: "https://drive.google.com/drive/folders/1wRMQgeO_bVdYFRLRxRC-Ns5qPXgOYIPb?usp=sharing",
    capstoneProjects: "https://drive.google.com/drive/folders/1KpJ0RiTp3MAq0jaS2Ed3BLP7CAGdez_E?usp=sharing",
    technicalProjects: "https://drive.google.com/drive/folders/1u7AwqW3tpaoz-FoIsh1eTTyM_z2HZOet?usp=sharing",
    certifications: "https://drive.google.com/drive/folders/16-Pn5SDCoX0DtprYj7uZflEYGHKWyqAM?usp=sharing",
    activities: "https://drive.google.com/drive/folders/1MjJk10DLFii3ASm_wnkmhas3d-pCzgOT?usp=sharing",
    resume: "https://drive.google.com/drive/folders/1nqsu6lZNA91559SZv3aguX5PauWyl87g?usp=sharing"
  },

  education: [
    {
      degree: "Post Graduate Diploma in Management (PGDM)",
      institution: "Fortune Institute of International Business (FIIB), New Delhi",
      period: "2026 – 2028",
      status: "Pursuing"
    },
    {
      degree: "Bachelor of Business Administration (BBA) – Finance",
      institution: "Lloyd Institute of Management & Technology, Greater Noida",
      period: "2026",
      status: "Completed"
    },
    {
      degree: "Class 12 (Senior Secondary) – CBSE",
      institution: "Boonmax Convent",
      period: "CBSE Board",
      status: "Completed"
    },
    {
      degree: "Class 10 (Secondary) – CBSE",
      institution: "St Thomas",
      period: "CBSE Board",
      status: "Completed"
    }
  ],

  technicalSkills: [
    { name: "Microsoft Excel", level: "Intermediate" },
    { name: "Python", level: "Intermediate" },
    { name: "SQL", level: "Intermediate" },
    { name: "Power BI", level: "Beginner" },
    { name: "Microsoft PowerPoint", level: "Intermediate" },
    { name: "Microsoft Word", level: "Intermediate" },
    { name: "Canva", level: "Intermediate" },
    { name: "GitHub", level: "Basic Familiarity" },
    { name: "Kaggle", level: "Basic Familiarity" }
  ],

  marketingSkills: [
    { name: "Market Research", level: "Intermediate" },
    { name: "Consumer Behaviour Analysis", level: "Intermediate" },
    { name: "Brand Positioning & STP Analysis", level: "Intermediate" },
    { name: "7Ps of Marketing", level: "Intermediate" }
  ],

  completedProjects: [
    {
      title: "SUMMIT-MOBI – AI-Powered Decision Support for Global Summit Traffic Management",
      category: "AI & Decision Support",
      summary: "Structured scenario-analysis project examining road-closure, traffic-diversion, security, and mobility trade-offs for major global summit operations."
    },
    {
      title: "Honasa Consumer (Mamaearth) – Financial Health Dashboard",
      category: "Financial Analysis",
      summary: "Financial health review and dashboard project evaluating key business performance indicators and financial standing."
    },
    {
      title: "Decathlon – Retail Performance Analysis",
      category: "Retail & Business Statistics",
      summary: "Analysis of multi-region quarterly retail store data covering checkout times, operating costs, customer satisfaction, and return/exchange patterns."
    },
    {
      title: "Decoding Brand Positioning in the Wild – Soft-Toy Retail Study",
      category: "Brand Positioning & Field Study",
      summary: "Primary field-based retail audit comparing store atmosphere, product display, pricing, and customer decision processes across MINISO, Hamleys, and Oye Toys."
    },
    {
      title: "Uber – SERVQUAL-Based Customer Experience Analysis",
      category: "Service Quality Research",
      summary: "Customer experience study mapping rider feedback in India across the five SERVQUAL dimensions: Reliability, Responsiveness, Assurance, Empathy, and Tangibles."
    },
    {
      title: "The Momo Hut – Consumer Journey Mapping",
      category: "Consumer Behaviour Fieldwork",
      summary: "Primary fieldwork study of a local food outlet in New Delhi mapping end-to-end customer touchpoints, value drivers, and physical space constraints."
    },
    {
      title: "Gloss & Glues – Founder Interview and Growth Strategy Analysis",
      category: "Business Model & Growth Strategy",
      summary: "Business model canvas and growth strategy study examining customer segments, value propositions, channels, and cost drivers of a personalised resin-art venture."
    }
  ],

  ongoingProjects: [
    {
      title: "Human Capital Management",
      focus: "Organisational & People Strategy"
    },
    {
      title: "AI and Future of Work",
      focus: "Technology & Workplace Transformation"
    },
    {
      title: "Business Model Growth Strategies",
      focus: "Strategic Scaling & Market Expansion"
    },
    {
      title: "Data Analysis using Python",
      focus: "Quantitative & Analytical Workflows"
    }
  ],

  certifications: [
    {
      title: "Build with AI: LLM-Powered Applications with Streamlit",
      issuer: "LinkedIn Learning",
      verifyUrl: "https://www.linkedin.com/learning/certificates/0403cf857291465004e8cf956f675fc1cf0f6e7a475e3b6fc048c303739a3695?trk=share_certificate"
    },
    {
      title: "Business Analysis Foundations",
      issuer: "LinkedIn Learning",
      verifyUrl: "https://www.linkedin.com/learning/certificates/c1ede12d3387489d3e2ff71eb1453b0bc9d553d21516639de1002a69c3517c14?trk=share_certificate"
    },
    {
      title: "Cultivating a Growth Mindset",
      issuer: "LinkedIn Learning",
      verifyUrl: "https://www.linkedin.com/learning/certificates/4ecdcd08743fb54833b2be867675d5ff19f624e69e1727a8aad9c56737434460?trk=share_certificate"
    },
    {
      title: "Foreign Exchange Fundamentals",
      issuer: "LinkedIn Learning",
      verifyUrl: "https://www.linkedin.com/learning/certificates/0e19f527c3a8803e956bd98829cd3676003fcadfccdb36f6ec38a717ca4449bc?trk=share_certificate"
    },
    {
      title: "GitHub Essential Training: 1 The Basics",
      issuer: "LinkedIn Learning",
      verifyUrl: "https://www.linkedin.com/learning/certificates/737679f4fccfbf21a723797f4e37022765da87ecff7d4dada311a6f4f3ae8dba?trk=share_certificate"
    },
    {
      title: "Hands-On AI: Build Automated Workflows in Google Workspace Studio",
      issuer: "LinkedIn Learning",
      verifyUrl: "https://www.linkedin.com/learning/certificates/d9bbdda7dfd42b27badef897861ef5941ecafa41726a4f6ade481da2961ff8c6?trk=share_certificate"
    },
    {
      title: "International Business and Finance",
      issuer: "LinkedIn Learning",
      verifyUrl: "https://www.linkedin.com/learning/certificates/e6c24d678bbd186c4939dd8cfdf49c4ca06c2a524fb14715ca3f856d895e87ed?trk=share_certificate"
    },
    {
      title: "Supabase Essential Training",
      issuer: "LinkedIn Learning",
      verifyUrl: "https://www.linkedin.com/learning/certificates/2b8286a53a82a5f333007e88e61edfbfc226292be8568fd241364b6ee85a2dfe?trk=share_certificate"
    },
    {
      title: "What Is Business Analysis?",
      issuer: "LinkedIn Learning",
      verifyUrl: "https://www.linkedin.com/learning/certificates/93cac8c376a43bd2f32f131b1074950e1983543515969bb8e4089ccffe54fab5?trk=share_certificate"
    }
  ],

  activities: [
    {
      title: "The Chaatpreneurs – FIIB Management Fair",
      type: "Experiential Learning Participation",
      description: "Participated in planning, branding, and operating a student food stall at the FIIB Management Fair, applying the 7Ps of Marketing framework in a live campus marketplace."
    },
    {
      title: "Gloss & Glues – BMSG Resin Art Activity",
      type: "Practical Business Activity",
      description: "Participated in practical business model exploration and customer-focused product study around personalised resin art offerings."
    },
    {
      title: "Academic Presentations & Team Projects",
      type: "Collaborative Learning",
      description: "Regular participation in structured case presentations, primary field studies, and group analytical assignments across marketing, economics, and finance courses."
    }
  ]
};

function getLevelBadgeClass(level) {
  if (level === "Intermediate") return "bg-blue-50 text-blue-700 border-blue-200";
  if (level === "Beginner") return "bg-slate-100 text-slate-700 border-slate-200";
  return "bg-slate-50 text-slate-600 border-slate-200";
}

function renderPortfolio() {
  // 1. Render Education
  const eduGrid = document.getElementById("education-grid");
  eduGrid.innerHTML = PORTFOLIO_DATA.education.map(item => `
    <div class="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/90 card-hover flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="text-xs font-semibold text-blue-700">${item.period}</span>
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white border border-slate-200 text-slate-600">${item.status}</span>
        </div>
        <h3 class="font-display text-lg font-bold text-slate-900">${item.degree}</h3>
        <p class="text-sm text-slate-600 mt-1">${item.institution}</p>
      </div>
    </div>
  `).join("");

  // 2. Render Technical Skills
  const techList = document.getElementById("technical-skills-list");
  techList.innerHTML = PORTFOLIO_DATA.technicalSkills.map(skill => `
    <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
      <span class="text-sm font-medium text-slate-800">${skill.name}</span>
      <span class="px-2.5 py-0.5 rounded-md text-xs font-semibold border ${getLevelBadgeClass(skill.level)}">${skill.level}</span>
    </div>
  `).join("");

  // 3. Render Marketing Skills
  const mktList = document.getElementById("marketing-skills-list");
  mktList.innerHTML = PORTFOLIO_DATA.marketingSkills.map(skill => `
    <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
      <span class="text-sm font-medium text-slate-800">${skill.name}</span>
      <span class="px-2.5 py-0.5 rounded-md text-xs font-semibold border ${getLevelBadgeClass(skill.level)}">${skill.level}</span>
    </div>
  `).join("");

  // 4. Render Completed Academic Projects
  const completedGrid = document.getElementById("completed-projects-grid");
  completedGrid.innerHTML = PORTFOLIO_DATA.completedProjects.map((proj, idx) => `
    <article class="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between card-hover">
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">${proj.category}</span>
          <span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Completed</span>
        </div>
        <h4 class="font-display text-base font-bold text-slate-900 leading-snug">
          ${idx + 1}. ${proj.title}
        </h4>
        <p class="text-sm text-slate-600 leading-relaxed">
          ${proj.summary}
        </p>
      </div>
      <div class="pt-5 mt-5 border-t border-slate-100">
        <a href="${PORTFOLIO_DATA.folders.academicProjects}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900">
          View Project →
        </a>
      </div>
    </article>
  `).join("");

  // 5. Render Ongoing Capstone Projects
  const ongoingGrid = document.getElementById("ongoing-projects-grid");
  ongoingGrid.innerHTML = PORTFOLIO_DATA.ongoingProjects.map((proj, idx) => `
    <article class="rounded-2xl bg-amber-50/30 border border-amber-200/80 p-5 flex flex-col justify-between card-hover">
      <div class="space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-semibold text-amber-800">Capstone 0${idx + 1}</span>
          <span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-100/80 text-amber-900">In Progress</span>
        </div>
        <h4 class="font-display text-base font-bold text-slate-900 leading-snug">${proj.title}</h4>
        <p class="text-xs text-slate-600">${proj.focus}</p>
      </div>
      <div class="pt-4 mt-4 border-t border-amber-200/50">
        <a href="${PORTFOLIO_DATA.folders.capstoneProjects}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-blue-700">
          View Folder →
        </a>
      </div>
    </article>
  `).join("");

  // 6. Render Certifications
  const certGrid = document.getElementById("certifications-grid");
  certGrid.innerHTML = PORTFOLIO_DATA.certifications.map(cert => `
    <div class="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between card-hover">
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold text-blue-700">${cert.issuer}</span>
          <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <h3 class="font-display text-sm font-bold text-slate-900 leading-snug">${cert.title}</h3>
      </div>
      <div class="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
        <a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1">
          Verify Certificate ↗
        </a>
      </div>
    </div>
  `).join("");

  // 7. Render Activities
  const actList = document.getElementById("activities-list");
  actList.innerHTML = PORTFOLIO_DATA.activities.map(act => `
    <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="font-display text-base font-bold text-slate-900">${act.title}</h3>
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white border border-slate-200 text-slate-600">${act.type}</span>
      </div>
      <p class="text-sm text-slate-600 leading-relaxed">${act.description}</p>
    </div>
  `).join("");
}

function initInteractions() {
  // Project Category Filter Tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectGroups = {
    completed: document.getElementById("group-completed"),
    ongoing: document.getElementById("group-ongoing"),
    technical: document.getElementById("group-technical")
  };

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach(b => {
        b.classList.remove("bg-white", "text-slate-900", "shadow-sm");
        b.classList.add("text-slate-600");
      });
      btn.classList.add("bg-white", "text-slate-900", "shadow-sm");
      btn.classList.remove("text-slate-600");

      Object.keys(projectGroups).forEach(key => {
        if (filter === "all" || filter === key) {
          projectGroups[key].classList.remove("hidden");
        } else {
          projectGroups[key].classList.add("hidden");
        }
      });
    });
  });

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  mobileBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
  });

  // Scroll Reveal Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  renderPortfolio();
  initInteractions();
});
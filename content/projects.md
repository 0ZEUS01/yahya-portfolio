---
items:
  # Add fr beside en when the French MP4, matching .vtt and .jpg are ready.
  - id: "arkx-insurance"
    title: "ARKx Insurance"
    tagline: "Salesforce insurance claims from initial filing to report approval"
    featured: true
    demoVideoUrl:
      en: "/videos/en/arkx.mp4"
    repoUrl: ""
    imageUrl: "https://res.cloudinary.com/dpwzye1tt/image/upload/v1777905386/f95a3086-ac9f-4d3b-800c-817769b5fa7e.png"
    problem: "Agents need to identify the right policy and pass the claim details to a field expert for inspection."
    solution: "Our team linked each claim to its policy and brought inspection notes and attachments together in a single report."
    impact: "Reviewers can open the report and supporting files directly from the claim before approving it."
    stack:
      - "Apex"
      - "LWC"
      - "Flow"
      - "SOQL"
      - "Agentforce"

  - id: "cid-doc-platform"
    title: "Document Management Platform"
    tagline: "Role-based corporate file hub deployed on-premise at CID"
    featured: true
    demoVideoUrl:
      en: "/videos/en/cid.mp4"
    repoUrl: ""
    imageUrl: "https://res.cloudinary.com/dpwzye1tt/image/upload/v1777905677/5f543a04-44fb-429c-8815-faf561b95de3.png"
    problem: "Scattered technical files without granular access control or fast in-browser viewing."
    solution: "Engineered folder hierarchies, role-based permissions, and integrated document previews with Angular, Spring Boot, and PostgreSQL."
    impact: "Deployed on CID's internal server so teams manage and preview files securely."
    stack:
      - "Angular"
      - "Spring Boot"
      - "PostgreSQL"
      - "Java"
      - "JavaScript"

  - id: "shopify-storefront"
    title: "Shopify storefront"
    tagline: "Built reusable Liquid sections and responsive product pages. Configured collections, inventory and third-party apps."
    featured: false
    stack: ["Shopify", "Liquid", "JavaScript", "HTML", "CSS", "Shopify CLI"]

  - id: "fleet-management-system"
    title: "Fleet Management System"
    tagline: "Native Android in-car app + Angular admin portal for HB Tech Services"
    featured: true
    demoVideoUrl:
      en: "/videos/en/carfleet.mp4"
    imageUrl: "https://res.cloudinary.com/dpwzye1tt/image/upload/v1777910442/41e24ef2-75d7-4535-b538-5d623d035d66.png"
    problem: "Tracking vehicles and scheduling maintenance across field operations."
    solution: "Paired an Android Studio / Java vehicle app with an Angular portal and Spring Boot + SQL Server backend."
    impact: "Centralizes live fleet monitoring, driver reporting, and automated maintenance schedules."
    stack:
      - "Android Studio"
      - "Java"
      - "Angular"
      - "Spring Boot"
      - "SQL Server"

  # --- Other Projects ---

  - id: "retail-pos-desktop"
    title: "Retail POS Desktop System"
    tagline: "Commercialized Windows POS & live inventory system for local shops"
    featured: false
    demoVideoUrl: ""
    repoUrl: ""
    liveUrl: ""
    problem: "Slow manual bookkeeping and stock mismatches during busy retail hours."
    solution: "Built a C# / .NET desktop app with barcode scanning and a SQL Server stock engine."
    impact: "Commercialized and sold to local retail stores for faster checkouts and live inventory tracking."
    stack:
      - ".NET"
      - "SQL Server"
      - "C#"

  - id: "kozinti-recipe-app"
    title: "Kozinti Recipe App"
    tagline: "Native Android social recipe app built with Java & Firebase"
    featured: false
    problem: "Sharing and browsing student recipes in a lightweight native mobile app."
    solution: "Crafted pure Android XML layouts, Java logic, and real-time Firebase sync."
    impact: "Delivered a native recipe hub with step-by-step guides and live cloud updates."
    stack:
      - "Android Studio"
      - "Java"
      - "Firebase"
      - "XML"

  - id: "project-progress-tracker"
    title: "Project Progress Tracker"
    tagline: "Real-time milestone & budget tracker replacing Excel at CID"
    featured: false
    problem: "Outdated spreadsheets caused delayed updates, missed budget shifts, and version conflicts."
    solution: "Built an Angular, Spring Boot, and PostgreSQL web app with role access and instant alerts."
    impact: "Gives managers a single source of truth with real-time milestone and budget notifications."
    stack:
      - "Angular"
      - "Spring Boot"
      - "PostgreSQL"

  - id: "conference-management-system"
    title: "Conference Management System"
    tagline: "Backend workflow & peer-review platform for academic conferences"
    featured: false
    problem: "Tracking registrations, paper submissions, reviews, and decisions manually."
    solution: "Built an async FastAPI + SQLAlchemy backend backed by SQL Server with role permissions."
    impact: "Streamlines submission workflows, reviewer assignment, and decision reporting."
    stack:
      - "FastAPI"
      - "Python"
      - "SQL Server"
      - "SQLAlchemy"

  - id: "ai-job-recommendation-system"
    title: "AI Job Recommendation System (LinkMe)"
    tagline: "Skill-matching job platform built at EMSI with Scikit-learn & Flask"
    featured: false
    problem: "Keyword-only job boards miss strong skill and profile matches."
    solution: "Built a Flask and MySQL recruitment app using Scikit-learn matching and email alerts."
    impact: "Connects candidates with relevant roles and sends automated match and status updates."
    stack:
      - "Flask"
      - "Python"
      - "Scikit-learn"
      - "MySQL"

  - id: "personalized-healthcare-tracker"
    title: "Personalized Healthcare Tracker"
    tagline: "AI-assisted Android fitness & nutrition tracker with Firebase"
    featured: false
    problem: "Generic workout and diet apps ignore individual metrics and changing goals."
    solution: "Built a native Android Java app with Firebase auth/sync and an AI recommendation API."
    impact: "Delivers tailored fitness and nutrition guidance that adapts as user data updates."
    stack:
      - "Android Studio"
      - "Java"
      - "Firebase"
      - "AI API"

  - id: "sga-operational-dashboard"
    title: "SGA Operational Dashboard"
    tagline: "Role-based analytics dashboard for General Secretariat leadership at CID"
    featured: false
    problem: "Leadership and pole managers needed clear metrics instead of raw administrative tables."
    solution: "Created role-tailored views using Angular, Spring Boot, and PostgreSQL."
    impact: "Improves executive and manager visibility into institutional operations and performance."
    stack:
      - "Angular"
      - "Spring Boot"
      - "PostgreSQL"
      - "Java"

  - id: "university-management-platform"
    title: "University Management Platform"
    tagline: "Dual student guidance & faculty workload portal at FST Errachidia"
    featured: false
    problem: "Fragmented student guidance and faculty teaching/schedule tracking."
    solution: "Built a responsive Laravel, MySQL, and Bootstrap platform with role-based access."
    impact: "Unifies student program guidance and faculty workload management in one system."
    stack:
      - "PHP (Laravel)"
      - "MySQL"
      - "Bootstrap"

  - id: "realtime-chat-application"
    title: "Real-Time Chat Application"
    tagline: "Cross-platform instant messaging app built with Flutter & Firebase"
    featured: false
    problem: "Delivering fast, synchronized messaging across devices from one codebase."
    solution: "Built a Flutter/Dart mobile interface backed by Firebase auth and real-time sync."
    impact: "Provides instant messaging and responsive mobile UX across platforms."
    stack:
      - "Flutter"
      - "Firebase"
      - "Dart"

  - id: "academic-management-platform"
    title: "Academic Management Platform"
    tagline: "Role-based school system for tuition, payroll & classes"
    featured: false
    problem: "Tutoring schools needed separate workflows for finance, staff, and schedules."
    solution: "Developed a Django, Python, and SQL Server web app with tailored role dashboards."
    impact: "Centralizes tuition tracking, teacher payroll, and classroom scheduling."
    stack:
      - "Django"
      - "Python"
      - "SQL Server"
      - "JavaScript"
---
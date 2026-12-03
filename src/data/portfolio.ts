
import { PortfolioData } from "@/types/portfolio";

/**
 * =======================================================================
 * CENTRAL PORTFOLIO CONFIGURATION
 * Bhashitha Vimukthi Pathirana
 * =======================================================================
 */

export const portfolioData: PortfolioData = {
  // =====================================================================
  // PERSONAL INFORMATION
  // =====================================================================

  personal: {
    firstName: "Bhashitha",
    lastName: "Vimukthi",
    fullName: "Bhashitha Vimukthi Pathirana",
    monogram: "BVP",
    role: "Cybersecurity Undergraduate",
    status: "Open to Learning & Opportunities",
    location: "Sri Lanka",
    email: "personal.bvp616@gmail.com",

    portraitPath: "/images/portrait.png",
    portraitAlt: "Bhashitha Vimukthi Pathirana",

    heroTaglineLeft: "Student • Tech Enthusiast • Gamer",
    heroTaglineRight:
      "Exploring technology, cybersecurity, and building things along the way",

    bioShort:
      "An undergraduate cybersecurity student passionate about technology, ethical hacking, software development, and continuously learning new things.",
  },

  // =====================================================================
  // ABOUT
  // =====================================================================

  about: {
    headline: "CURIOUS BY NATURE. ALWAYS LEARNING.",

    statement:
      "Technology is more than just a tool. It's an opportunity to explore, solve problems, challenge myself, and turn ideas into something meaningful.",

    paragraphs: [
      "I'm Bhashitha Vimukthi Pathirana, an undergraduate pursuing a B.Sc. (Hons) in Cybersecurity at SLTC Research University. I'm particularly interested in cybersecurity, ethical hacking, system security, and software development. I enjoy exploring new technologies, learning how systems work, and developing my technical knowledge through practical experiences.",

      "Outside academics, I'm someone who enjoys gaming, experimenting with technology, taking part in university activities, and working with people. My experiences in event organizing have helped me develop teamwork, communication, coordination, and leadership skills. I'm always looking for opportunities to learn, grow, and challenge myself.",
    ],

    values: [
      {
        title: "Continuous Learning",
        description:
          "Always exploring new technologies, developing technical knowledge, and improving through experience.",
      },
      {
        title: "Teamwork & Collaboration",
        description:
          "Working with others, sharing ideas, supporting teammates, and contributing toward common goals.",
      },
      {
        title: "Curiosity & Problem Solving",
        description:
          "Exploring how things work, approaching challenges with curiosity, and finding practical solutions.",
      },
    ],

    interests: [
      "Cybersecurity",
      "Ethical Hacking",
      "Computer Networking",
      "System Security",
      "Software Development",
      "Technology Exploration",
      "Gaming",
      "Event Coordination",
    ],

    quickFacts: [
      {
        label: "Status",
        value: "Cybersecurity Undergraduate",
      },
      {
        label: "Education",
        value: "B.Sc. (Hons) in Cybersecurity",
      },
      {
        label: "University",
        value: "SLTC Research University",
      },
      {
        label: "Location",
        value: "Sri Lanka",
      },
    ],
  },

  // =====================================================================
  // SKILLS
  // =====================================================================

  skills: {
    headline: "SKILLS & AREAS OF INTEREST",

    subheadline:
      "Skills I've developed so far, alongside the areas I'm continuously exploring and improving.",

    categories: [
      {
        id: "programming",
        title: "Programming & Development",
        subtitle:
          "Programming fundamentals, software development, and web technologies",

        skills: [
          { name: "Python", highlight: true },
          { name: "Java", highlight: true },
          { name: "HTML & CSS" },
          { name: "Software Development" },
          { name: "Programming Fundamentals" },
          { name: "Problem Solving" },
        ],
      },

      {
        id: "cybersecurity",
        title: "Cybersecurity & Security Foundations",
        subtitle:
          "Building a foundation in cybersecurity through coursework, practical exploration, and continuous learning",

        skills: [
          {
            name: "Cybersecurity Fundamentals",
            highlight: true,
          },
          {
            name: "Information Security Principles",
            highlight: true,
          },
          { name: "Computer Networking Fundamentals" },
          { name: "Linux & Command Line Basics" },
          { name: "Ethical Hacking Concepts" },
          { name: "Web Security Fundamentals" },
          { name: "Threat & Vulnerability Awareness" },
          { name: "Python for Security Learning" },
        ],
      },

      {
        id: "productivity",
        title: "Productivity & Digital Tools",
        subtitle:
          "Digital productivity tools, office applications, and creative software",

        skills: [
          { name: "Microsoft Office", highlight: true },
          { name: "Canva", highlight: true },
          { name: "Computer Applications" },
          { name: "AI Tools" },
          { name: "Digital Productivity" },
        ],
      },

      {
        id: "soft-skills",
        title: "Communication & Teamwork",
        subtitle:
          "Communication, collaboration, coordination, and working with teams",

        skills: [
          { name: "Communication", highlight: true },
          { name: "Teamwork", highlight: true },
          { name: "Event Coordination" },
          { name: "Leadership" },
          { name: "Organization & Planning" },
          { name: "Problem Solving" },
          { name: "Logistics & Operations" },
        ],
      },
    ],

    tickerSkills: [
      "Cybersecurity",
      "Python",
      "Java",
      "Ethical Hacking Concepts",
      "Networking Fundamentals",
      "Linux Fundamentals",
      "Information Security",
      "Web Security",
      "Software Development",
      "HTML & CSS",
      "Microsoft Office",
      "AI Tools",
      "Problem Solving",
      "Continuous Learning",
    ],
  },

  // =====================================================================
  // PROJECTS & CONTRIBUTIONS
  // =====================================================================

  projects: {
    headline: "PROJECTS & CONTRIBUTIONS",

    subheadline:
      "A collection of things I've built, explored, and contributed to.",

    items: [
      // ---------------------------------------------------------------
      // PERSONAL PROJECTS
      // ---------------------------------------------------------------

      {
        slug: "library-management-system",

        title: "Library Management System",

        subtitle: "A desktop-based library management application",

        category: "Software Development",
        year: "2025",
        featured: true,
        projectType: "personal",

        coverImage: "/images/projects/lims.png",

        description:
          "Designed and developed a desktop-based Library Management System using Python and Tkinter. The project focused on applying programming fundamentals to a practical application, providing a graphical interface for managing basic library operations.",

        challenge:
          "Translating library management requirements into a functional desktop application while keeping the interface simple and making the different operations work together consistently.",

        solution:
          "Developed a graphical user interface using Tkinter and implemented the application's functionality with Python. Organized the application into manageable components and used the project to strengthen practical programming and problem-solving skills.",

        keyFeatures: [
          "Desktop graphical user interface",
          "Python-based application",
          "Tkinter interface",
          "Library management functionality",
          "Practical application of programming fundamentals",
        ],

        technologies: ["Python", "Tkinter"],

        liveUrl: "",
        githubUrl: "https://github.com/pbvimukthi/LiMs",

        metrics: [],
      },

      {
        slug: "personal-portfolio",

        title: "Personal Portfolio Website",

        subtitle:
          "My first personal website built using HTML, CSS, and JavaScript.",

        category: "Web Development",
        year: "2025",
        featured: false,
        projectType: "personal",

        coverImage: "/images/projects/portfolio.png",

        description:
          "Designed and developed my first personal portfolio website as part of a module CA assignment. Built using HTML, CSS, and JavaScript, the website introduced my background, showcased my skills and projects, and provided a platform to present my academic and technical journey. Although it is no longer maintained, it marked an important step in my web development journey.",

        challenge:
          "Creating a complete and visually engaging portfolio using only HTML, CSS, and vanilla JavaScript while balancing responsive layouts, interactive elements, animations, and clear content presentation.",

        solution:
          "Built the website from the ground up using HTML for structure, CSS for styling and responsive layouts, and JavaScript for interactive functionality. Experimented with animations and transitions to improve the overall browsing experience.",

        keyFeatures: [
          "Personal profile and introduction",
          "Skills showcase",
          "Projects and event portfolio",
          "Education and experience",
          "Responsive portfolio design",
          "Contact information",
        ],

        technologies: ["HTML", "CSS", "JavaScript"],

        liveUrl: "https://pbvimukthi.github.io/portfolio/",
        githubUrl: "https://github.com/pbvimukthi/portfolio",

        metrics: [],
      },

      // ---------------------------------------------------------------
      // VOLUNTEERING PROJECTS
      // ---------------------------------------------------------------

      {
        slug: "stargaze-25",

        title: "STARGAZE'25",

        subtitle:
          "Event Coordinator - Event Handling & Coordination Team",

        category: "Event Management / Teamwork",
        year: "2025",
        featured: true,
        projectType: "volunteering",

        coverImage: "/images/projects/stargaze.png",

        description:
          "Contributed to STARGAZE'25, a space observation event organized by Students for the Exploration and Development of Space (SEDS) SLTC. Served as an Event Coordinator in the Event Handling & Coordination Team, supporting event arrangements, participant coordination, logistics, and the smooth execution of space science-based activities.",

        challenge:
          "Coordinating event arrangements and supporting participant handling while ensuring that scheduled activities, logistical requirements, and team responsibilities were properly organized.",

        solution:
          "Worked alongside the Event Handling & Coordination Team to assist with event preparation, coordinate assigned responsibilities, support logistical arrangements, and help maintain smooth event operations.",

        keyFeatures: [
          "Event Coordinator role",
          "Event handling and coordination",
          "Participant coordination",
          "Logistics support",
          "Team collaboration",
          "Space science event experience",
        ],

        technologies: [
          "Event Coordination",
          "Teamwork",
          "Communication",
          "Organization",
        ],

        liveUrl:
          "https://www.facebook.com/media/set?vanity=SLTCMedia&set=a.1345178880962127",
        githubUrl: "",

        metrics: [],
      },

      {
        slug: "satvision-26",

        title: "SatVision'26",

        subtitle:
          "Assistant Team Head - Event Handling & Coordination Team",

        category: "Event Management / Leadership",
        year: "2026",
        featured: true,
        projectType: "volunteering",

        coverImage: "/images/projects/satvision.png",

        description:
          "Contributed to SatVision'26, a national space communication technical event organized by Students for the Exploration and Development of Space (SEDS) SLTC. Served as Assistant Team Head of the Event Handling & Coordination Team, assisting with team coordination, event arrangements, logistical planning, and operational activities throughout the event.",

        challenge:
          "Supporting the coordination of a team while managing event-related responsibilities, handling logistical requirements, and ensuring that assigned activities were completed according to the event plan.",

        solution:
          "Assisted the team head in coordinating team responsibilities, communicating with team members, supporting event preparations, and helping manage operational arrangements to contribute to smooth event execution.",

        keyFeatures: [
          "Assistant Team Head role",
          "Team coordination",
          "Event planning and preparation",
          "Logistics and operations",
          "Team management support",
          "Organizing committee collaboration",
        ],

        technologies: [
          "Leadership",
          "Event Management",
          "Team Coordination",
          "Communication",
        ],

        liveUrl:
          "https://www.facebook.com/media/set/?vanity=SLTCMedia&set=a.1470837631729584",
        githubUrl: "",

        metrics: [],
      },

      {
        slug: "jamborieee-26",

        title: "JamborIEEE'26",

        subtitle: "Team Member - Program Team",

        category: "Event Management / Volunteering",
        year: "2026",
        featured: false,
        projectType: "volunteering",

        coverImage: "/images/projects/jamborieee.png",

        description:
          "Contributed to JamborIEEE'26 as a member of the Program Team. Worked alongside fellow team members in supporting program activities, event preparation, activity coordination, and the organization of the event's scheduled sessions.",

        challenge:
          "Helping coordinate multiple program activities while keeping track of schedules, assigned responsibilities, and participant engagement throughout the event.",

        solution:
          "Collaborated with the Program Team to assist with activity preparation, support scheduling and coordination, communicate with fellow team members, and contribute to the successful delivery of program activities.",

        keyFeatures: [
          "Program Team involvement",
          "Program activity coordination",
          "Scheduling support",
          "Participant engagement",
          "Team collaboration",
          "Event preparation",
        ],

        technologies: [
          "Event Coordination",
          "Communication",
          "Teamwork",
          "Organization",
        ],

        liveUrl:
          "https://www.facebook.com/media/set/?vanity=SLTCMedia&set=a.1465214748958539",
        githubUrl: "",

        metrics: [],
      },

      {
        slug: "stack-zero",

        title: "STACK//ZERO",

        subtitle:
          "Team Deputy Head - Logistics & Operations Committee",

        category: "Event Management / Leadership",
        year: "2026",
        featured: false,
        projectType: "volunteering",

        coverImage: "/images/projects/stackzero.png",

        description:
          "Contributed to STACK//ZERO, an event organized by the Faculty of Computing & IT. Served as Team Deputy Head of the Logistics & Operations Committee, assisting with logistical planning, event arrangements, decorations, setup preparation, and coordination of operational requirements.",

        challenge:
          "Managing logistical arrangements and coordinating setup requirements while working within event timelines and ensuring that the venue and required resources were prepared properly.",

        solution:
          "Worked with the committee to coordinate assigned logistics and setup responsibilities, assist with decorations and arrangements, communicate with team members, and support the preparation and execution of event operations.",

        keyFeatures: [
          "Team Deputy Head role",
          "Logistics and operations",
          "Event setup coordination",
          "Decoration and arrangement support",
          "Team coordination",
          "Organizing committee collaboration",
        ],

        technologies: [
          "Leadership",
          "Logistics",
          "Event Coordination",
          "Teamwork",
        ],

        liveUrl:
          "https://www.facebook.com/media/set?vanity=SLTCMedia&set=a.1474593774687303",
        githubUrl: "",

        metrics: [],
      },

      {
        slug: "ieee-day-2026",
        title: "IEEE Day 2026",
        subtitle: "Team Member - Program Team",
        category: "Event Management / Volunteering",
        year: "2026",
        featured: false,
        projectType: "volunteering",
        coverImage: "/images/projects/ieeeday.png",
        description:
          "Contributed to IEEE Day 2026 as a Program Team Member, a celebration organized by the IEEE Student Branch of SLTC. The event brought together IEEE members and students to celebrate volunteering, collaboration, leadership, and professional development.",
        challenge:
          "Supporting event activities and coordinating assigned responsibilities while helping ensure a smooth experience for participants.",
        solution:
          "Worked alongside fellow volunteers and the organizing team to support event activities and contribute to the successful execution of the celebration.",
        keyFeatures: [
          "IEEE Student Branch of SLTC",
          "IEEE Day celebration",
          "Volunteer involvement",
          "Event coordination support",
          "Team collaboration",
          "Student engagement",
        ],
        technologies: [
          "Event Coordination",
          "Communication",
          "Teamwork",
          "Organization",
        ],
        liveUrl:
          "https://web.facebook.com/media/set/?vanity=SLTCMedia&set=a.1584329623713717",
        githubUrl: "",
        metrics: [],
      },

      {
        slug: "ieee-decodextreme-prextreme-2026",

        title: "IEEE DecodeXtreme 2026",

        subtitle:
          "Technical Team Member - PreXtreme Programming Challenge",

        category: "Technical Event / Volunteering",
        year: "2026",
        featured: true,
        projectType: "volunteering",

        coverImage: "/images/projects/decodextreme.png",

        description:
          "Contributed to IEEE DecodeXtreme 2026, an online programming initiative featuring technical sessions and a PreXtreme coding workshop to help students prepare for IEEEXtreme 20.0. Served as a Technical Team Member, supporting the technical side of the online sessions and workshop in collaboration with the organizing team.",

        challenge:
          "Supporting the technical operations of an online learning and coding event, where reliable session access, smooth communication, and coordination are important for delivering a positive participant experience.",

        solution:
          "Worked as part of the Technical Team to support the online sessions and PreXtreme workshop, using Discord and Zoom for online coordination and sessions, and HackerRank for the coding environment. Assisted with technical coordination and helped address technical requirements during the event.",

        keyFeatures: [
          "Technical Team Member role",
          "Online technical sessions",
          "PreXtreme coding workshop",
          "Technical event support",
          "Team collaboration",
          "Competitive programming preparation",
        ],

        technologies: [
          "Discord",
          "Zoom",
          "HackerRank",
          "Technical Support",
        ],

        liveUrl: "https://www.ieee.lk/events/593076",

        githubUrl: "",

        metrics: [],
      },
    ],
  },

  // =====================================================================
  // EDUCATION & PERSONAL JOURNEY
  // =====================================================================

  journey: {
    headline: "MY JOURNEY SO FAR",

    subheadline:
      "From my school days to university life, every milestone has been part of my journey of learning, growth, and discovery.",

    milestones: [
      {
        year: "2015",
        period: "2015",

        title: "Joined Debarawewa National College",

        subtitle: "H/ Debarawewa National College",

        description:
          "Began my academic journey at H/ Debarawewa National College, marking the start of my school education and the foundation for everything that followed.",

        category: "education",

        tags: [
          "School",
          "Debarawewa National College",
          "Education",
        ],
      },

      {
        year: "2021",
        period: "2020 / 2021",

        title: "GCE Ordinary Level Examination",

        subtitle: "GCE O/L Examination 2020/21",

        description:
          "Successfully completed the GCE Ordinary Level Examination, achieving an outstanding result of 9 A passes across all subjects.",

        category: "achievement",

        tags: [
          "GCE O/L",
          "2020/21",
          "9 A Passes",
        ],
      },

      {
        year: "2024",
        period: "2023 / 2024",

        title: "GCE Advanced Level Examination",

        subtitle: "GCE A/L Examination 2023/24",

        description:
          "Successfully completed the GCE Advanced Level Examination, achieving 1 B and 2 C passes.",

        category: "education",

        tags: [
          "GCE A/L",
          "2023/24",
          "1 B",
          "2 C",
        ],
      },

      {
        year: "2025",
        period: "2025 – PRESENT",

        title: "Joined SLTC Research University",

        subtitle: "B.Sc. (Hons) in Cybersecurity",

        description:
          "Started my undergraduate journey at SLTC Research University, pursuing a B.Sc. (Hons) in Cybersecurity and developing my knowledge in technology, information security, and computing.",

        category: "education",

        tags: [
          "SLTC",
          "University",
          "Cybersecurity",
          "Undergraduate",
        ],
      },

      {
        year: "2025",
        period: "2025",

        title: "Member of SEDS SLTC",

        subtitle:
          "Students for the Exploration and Development of Space – SLTC",

        description:
          "Became a member of SEDS SLTC, joining a university community focused on space science, technology, innovation, collaboration, and student-led activities.",

        category: "achievement",

        tags: [
          "SEDS SLTC",
          "Membership",
          "Technology",
          "2025",
        ],
      },

      {
        year: "2026",
        period: "2026",

        title: "Assistant Web and Technology Manager",

        subtitle: "SEDS SLTC – Executive Committee 2026",

        description:
          "Joined the SEDS SLTC 2026 Executive Committee as Assistant Web and Technology Manager, taking on responsibilities related to the society's website, digital presence, and technology-related activities.",

        category: "achievement",

        tags: [
          "SEDS SLTC",
          "Executive Committee",
          "Web & Technology",
          "2026",
        ],
      },
    ],
  },

  // =====================================================================
  // CONTACT
  // =====================================================================

  contact: {
    headline: "LET'S CONNECT",

    subheadline:
      "Have an idea, an opportunity, a project, or simply want to talk about technology? Feel free to reach out.",

    invitation: "GET IN TOUCH",

    email: "personal.bvp616@gmail.com",

    location: "Sri Lanka",

    socials: [
      {
        platform: "GitHub",
        url: "https://github.com/pbvimukthi",
        handle: "@pbvimukthi",
        icon: "github",
      },

      {
        platform: "LinkedIn",
        url: "https://www.linkedin.com/in/pbvimukthi/",
        handle: "Bhashitha Vimukthi Pathirana",
        icon: "linkedin",
      },

      {
        platform: "Facebook",
        url: "https://www.facebook.com/pbvimukthi",
        handle: "pbvimukthi",
        icon: "facebook",
      },

      {
        platform: "Instagram",
        url: "https://www.instagram.com/bhashitha_vimukthi",
        handle: "@bhashitha_vimukthi",
        icon: "instagram",
      },
    ],
  },

  // =====================================================================
  // NAVIGATION
  // =====================================================================

  navigation: [
    { label: "Overview", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Journey", href: "#journey" },
    { label: "Contact", href: "#contact" },
  ],
};

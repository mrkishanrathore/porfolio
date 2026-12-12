/* Portfolio content for Kishan Rathore.
 * Edit this file to update the text, links and sections shown on the site.
 * Colours live in src/_globalColor.scss.
 */

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Kishan Rathore",
  title: "Hi, I'm Kishan",
  subTitle: emoji(
    "Full Stack Developer 🚀 building enterprise web applications with C#, .NET, JavaScript and SQL. I work on warehouse management software, REST APIs, Oracle Fusion ERP integrations and carrier integrations such as FedEx and UPS, and I also build with React and Node.js."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1HwB9PQ0ziWK-FzVFYM9BJ17OIenejrSK/view?usp=drive_link", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/mrkishanrathore",
  linkedin: "https://www.linkedin.com/in/kishan-rathour-56b02b159",
  gmail: "KishanRathore58262@gmail.com",
  display: true // Set false to hide this section
};

// Skills Section

const skillsSection = {
  title: "What I do",

  subTitle:
    "PASSIONATE FULL STACK DEVELOPER BUILDING ENTERPRISE & CLOUD INTEGRATED APPLICATIONS",
  skills: [
    emoji(
      "⚡ Develop scalable web applications with strong backend logic using C#, .NET, and SQL"
    ),
    emoji(
      "⚡ Build interactive user interfaces with JavaScript and modern frontend frameworks"
    ),
    emoji(
      "⚡ Integrate enterprise systems with Oracle Fusion, WMS, and third-party services like FedEx, UPS, and cloud platforms"
    )
  ],

  // Icons use Font Awesome class names: https://fontawesome.com/icons

  softwareSkills: [
    {
      skillName: "HTML5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "CSS3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "C# / .NET",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "SQL Server / Oracle / PostgreSQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "React (Basic)",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Node.js & Express (Basic)",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "Oracle Fusion ERP",
      fontAwesomeClassname: "fas fa-cloud"
    },
    {
      skillName: "WiX Toolset",
      fontAwesomeClassname: "fas fa-box"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "AWS (Aurora, API Integration)",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    }
  ],

  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Maharishi Dayanand University",
      logo: require("./assets/images/mduLogo.png"),
      subHeader: "Bachelor of Technology in Computer Science",
      duration: "2020 - 2024",
      desc: "Completed B.Tech in Computer Science with strong focus on software development, databases, and system design.",
      descBullets: [
        "Studied core subjects: Data Structures, Algorithms, DBMS, Operating Systems, and Software Engineering",
        "Built academic and personal projects using C#, Java, JavaScript, SQL, and web technologies"
      ]
    },
    {
      schoolName: "Scaler",
      logo: require("./assets/images/scalerLogo.png"),
      subHeader: "Data Structures and Algorithms with Java",
      duration: "2023",
      desc: "Completed intensive industry-oriented training in problem solving and core computer science concepts.",
      descBullets: [
        "Hands-on practice with DSA using Java",
        "Solved 500+ coding problems and worked on real-world case studies"
      ]
    }
  ]
};

// Proficiency bars

const techStack = {
  viewSkillBars: true, // Set false to hide the proficiency bars
  experience: [
    {
      Stack: "Programming",
      progressPercentage: "90%"
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Frontend/Design",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true, // Set false to hide this section
  experience: [
    {
      role: "Full Stack Developer / Oracle Fusion Developer",
      company: "Inyxa",
      companylogo: require("./assets/images/inyxaLogo.png"),
      date: "June 2025 – Present",
      desc: "Working on enterprise-grade Warehouse Management System (EasyPick WMS) and Oracle Fusion ERP integrations.",
      descBullets: [
        "Developing and customizing WMS modules using C#, .NET, JavaScript, and SQL based on client requirements",
        "Designed REST APIs for inventory, order, and shipment workflows",
        "Integrated FedEx and UPS APIs for real-time shipping, label generation, and tracking",
        "Implemented Oracle Fusion ERP integration for end-to-end enterprise data synchronization",
        "Built a one-click installer using WiX Toolset to automate application and database deployment"
      ]
    },
    {
      role: "Salesforce Developer Intern",
      company: "Salesforce (Virtual Internship)",
      companylogo: require("./assets/images/salesforceLogo.jpg"),
      date: "Nov 2023 – Jan 2024",
      desc: "Completed hands-on virtual internship focused on Salesforce platform development and customization.",
      descBullets: [
        "Developed backend logic using Apex and wrote SOQL queries for data processing",
        "Worked with Salesforce objects, workflows, and custom application development",
        "Gained practical experience in CRM customization and cloud-based application architecture"
      ]
    }
  ]
};

// Open source section: shows your pinned GitHub repos (see README for setup)

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Major projects

const bigProjects = {
  title: "Major Projects",
  subtitle:
    "ENTERPRISE AND REAL-TIME APPLICATIONS I HAVE BUILT AND CONTRIBUTED TO",
  projects: [
    {
      image: require("./assets/images/easypickLogo.png"),
      projectName: "EasyPick WMS",
      projectDesc:
        "Enterprise-grade Warehouse Management System built using .NET, JavaScript, SQL Server, Oracle, and PostgreSQL. Includes inventory, order fulfillment, logistics, FedEx & UPS integrations, and Oracle Fusion ERP connectivity.",
      footerLink: [
        {
          name: "Project Details",
          url: "https://inyxa.com/inyxa-easy-pick/"
        }
      ]
    },
    {
      image: require("./assets/images/installer.png"),
      projectName: "EasyPick One-Click Installer",
      projectDesc:
        "Automated deployment solution built using WiX Toolset and .NET to install application binaries and configure databases with minimal manual effort.",
      footerLink: [
        {
          name: "GitHub Repo",
          url: "https://github.com/mrkishanrathore/DotNet_SoftWare_Installer_Wix"
        }
      ]
    },
    {
      image: require("./assets/images/multiplayerLogo.png"),
      projectName: "Multiplayer Games Platform",
      projectDesc:
        "Real-time multiplayer gaming platform built with React, Node.js, Express, and Socket.io featuring live chat and synchronized gameplay.",
      footerLink: [
        {
          name: "GitHub Repo",
          url: "https://github.com/mrkishanrathore/React_Socket_Multiplayers_Games"
        }
      ]
    }
  ],
  display: true
};

// Achievement Section

const achievementSection = {
  title: emoji("Achievements and Certifications 🏆"),
  subtitle:
    "Certifications, Professional Milestones, and Key Technical Accomplishments",

  achievementsCards: [
    {
      title: "Salesforce Developer Virtual Internship",
      subtitle:
        "Completed Salesforce Developer Virtual Internship with hands-on experience in Apex, SOQL, workflows, and CRM customization.",
      image: require("./assets/images/salesforceLogo.jpg"),
      imageAlt: "Salesforce Logo",
      footerLink: [
        {
          name: "Internship Certificate",
          url: "https://drive.google.com/file/d/1GZhwvbRPO52R2kq3DERf8eF6cBqrxjkL/view?usp=drive_link"
        }
      ]
    },
    {
      title: "Scaler DSA with Java Certification",
      subtitle:
        "Completed Data Structures and Algorithms program with problem-solving, system design basics, and competitive programming practice.",
      image: require("./assets/images/scalerLogo.png"),
      imageAlt: "Scaler Logo",
      footerLink: [
        {
          name: "Course Certificate",
          url: "https://drive.google.com/file/d/1Gha7AxybpnYdnVklWsApFccjzV_0GoNz/view?usp=drive_link"
        }
      ]
    },
    {
      title: "Enterprise WMS & Oracle Fusion Integration",
      subtitle:
        "Successfully delivered production-grade integrations between EasyPick WMS, Oracle Fusion ERP, and shipping carriers (FedEx & UPS).",
      image: require("./assets/images/oracleLogo.jpg"),
      imageAlt: "Oracle Logo",
      footerLink: [
        {
          name: "About EasyPick WMS",
          url: "https://inyxa.com/inyxa-easy-pick/"
        }
      ]
    },
    {
      title: "Real-Time Multiplayer Platform",
      subtitle:
        "Built a real-time multiplayer gaming platform using React, Node.js, and Socket.io with live chat and gameplay sync.",
      image: require("./assets/images/socketioLogo.png"),
      imageAlt: "Socket.io Logo",
      footerLink: [
        {
          name: "GitHub Repository",
          url: "https://github.com/mrkishanrathore/React_Socket_Multiplayers_Games"
        }
      ]
    }
  ],
  display: true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle: "", // TODO(Kishan): add a blog subtitle if you enable this section
  displayMediumBlogs: "false", // Set "true" to show posts fetched from Medium (needs MEDIUM_USERNAME at build time)
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "Talks",
  subtitle: "", // TODO(Kishan): add a subtitle if you enable this section

  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "", // TODO(Kishan): add a subtitle if you enable this section
  podcast: [], // Podcast embed URLs
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Open to full stack roles, project discussions and collaborations. Whether you have an opportunity or just want to say hi, my inbox is open.",
  number: "+91-9318366030",
  email_address: "KishanRathore58262@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "", // TODO(Kishan): your X/Twitter username without @, if you enable this section
  display: false // Set true to display this section
};

const isHireable = true; // Shown as "Open for opportunities: Yes/No" on the GitHub profile card

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};

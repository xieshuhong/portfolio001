import {
  javascript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  threejs,
  freelance,
  delixi,
  python,
  github,
  java,
  stockmarket,
  meinergy,
  chat,
  summarize,
  frontend,
  python1,
  stockmarket1,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Frontend Designer",
    icon: frontend,
  },
  {
    title: "Python Developer",
    icon: python1,
  },
  {
    title: "Stock Market Enthusiast",
    icon: stockmarket1,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },

  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "github",
    icon: github,
  },
  {
    name: "python",
    icon: python,
  },
  {
    name: "java",
    icon: java,
  },
];

const experiences = [
  {
    title: "Freelance Developer",
    company_name: "Freelance",
    icon: freelance,
    iconBg: "#383E56",
    date: "Jan 2023 - Present",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Software Developer",
    company_name: "Delixi Electric Co. Ltd.",
    icon: delixi,
    iconBg: "#383E56",
    date: "Feb 2021 - Aug 2022",
    points: [
      "Designed and implemented an IoT-enabled smart metering system encompassing power modules, voltage and current sampling, anti-theft features, alarms, and storage.",
      "Developed and managed an integrated CRM system, handling sales forecasting, warehouse logistics, inventory, and performance analytics. Conducted bug fixes, code reviews, and enhanced code quality."
    ],
  },
  {
    title: "Software Developer",
    company_name: "Tellhow Meinergy",
    icon: meinergy,
    iconBg: "#fff",
    date: "Jun 2018 - Dec 2020",
    points: [
      "Designed and developed the owlEye system, efficiently controlling various infrastructure devices (diesel generators, rectifiers, solar panels, air-conditioning, batteries, access control).",
      "Utilized OpenLayers for GIS MAP to showcase equipment defects and provided real-time energy usage analysis, historical trend analysis, and multiple energy distribution insights.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  // {
  //   name: "Animazing - Frontend Animation Showcase",
  //   description:
  //     "This project was created to showcase my animation and front-end skills. The colors, animations, and transitions are inspired by some of the most well used software, applications and websites.",
  //   tags: [
  //     {
  //       name: "react",
  //       color: "blue-text-gradient",
  //     },
  //     // {
  //     //   name: "javascript",
  //     //   color: "green-text-gradient",
  //     // },
  //     {
  //       name: "tailwind",
  //       color: "pink-text-gradient",
  //     },
  //     {
  //       name: "framer-motion",
  //       color: "orange-text-gradient",
  //     },
  //   ],
  //   image: animazing,
  //   source_code_link: "https://shivxmr-animazing.netlify.app/",
  //   deployment_link: "https://shivxmr-animazing.netlify.app",
  // },
  {
    name: "SUMZ - Summarize Articles",
    description:
      "Simplify your reading with Summize, an open-source article summarizer that transforms lengthy articles into clear and concise summaries.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "api",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "open-source",
        color: "orange-text-gradient",
      },
    ],
    image: summarize,
    source_code_link: "https://github.com/shivxmr/ai-summarizer",
    deployment_link: "https://shivxmr-ai-summarizer.netlify.app/",
  },
  {
    name: "MERN Stack Chat App",
    description:
      "A dynamic chat application developed using the MERN stack and Socket.io. With robust features like authentication, JWT integration, and Bcrypt.js encryption, this app delivers secure and real-time communication.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "node js",
        color: "orange-text-gradient",
      },
      // {
      //   name: "express js",
      //   color: "white-text-gradient",
      // },
    ],
    image: chat,
    source_code_link: "https://github.com/shivxmr/MERN-Chat-App",
  },
  {
    name: "Stock Price Predictor",
    description:
      "Predicted the price of the S&P500 stock market index. Created an initial ML Model to estimate accuracy, then built a backtesting engine to more accurately measure accuracy & to further improve the accuracy.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "jupyter",
        color: "green-text-gradient",
      },
      {
        name: "yfinance",
        color: "pink-text-gradient",
      },
      {
        name: "scikit-learn",
        color: "orange-text-gradient",
      },
    ],
    image: stockmarket,
    source_code_link: "https://github.com/shivxmr/Stock-Price-Predictor",
  },
];

export { services, technologies, experiences, testimonials, projects };

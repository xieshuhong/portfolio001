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
  iot,
  data,
  delixi,
  spider,
  python,
  github,
  java,
  energy,
  meinergy,
  chat,
  summarize,
  frontend,
  python1,
  stockmarket1,
  plane,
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
    title: "Software Developer",
    company_name: "SyvTech Solutions",
    icon: iot,
    iconBg: "#383E56",
    date: "Jan 2025 – Present",
    points: [
      "Collaborated closely with clients to understand business needs, gather feedback, and quickly iterate on solutions, ensuring high satisfaction and alignment with project goals.",
      "Developed and deployed robust REST APIs, enabling seamless integration with third-party systems and enhancing data exchange capabilities",
      "Introduced and maintained Playwright for end-to-end testing, automating and validating the user experience across multiple browsers and environments, contributing to high-quality production-ready releases."
    ],
  },
  {
    title: "Software Developer",
    company_name: "Nexix Inc.",
    icon: data,
    iconBg: "#383E56",
    date: "Oct 2024 - Jan 2025",
    points: [
      "Contributed to front-end development using Angular to create dynamic and responsive user interfaces.",
      "Designed and developed applications using Java, and MySQL, ensuring scalability and robust performance."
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
  {
    title: "Frontend Web Developer",
    company_name: "Wanfeng Co. Ltd.",
    icon: spider,
    iconBg: "#fff",
    date: "Feb 2017 - Mar 2018",
    points: [
      "Created user management for easy registration and account handling, streamlined order processing covering placement, tracking, and status updates, and integrated review modules for user feedback on products and experiences."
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
  {
    name: "IoT-Enabled Smart Metering Application",
    description:
      "Integrated IoT devices using MQTT for real-time communication, and implemented an IoT-enabled smart metering system encompassing power modules, voltage, current sampling and alarms," +
      "it achieved 30% reduction in power usage per household",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "MySQL",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "MQTT",
        color: "green-pink-gradient",
      },
      {
        name: "Docker",
        color: "orange-text-gradient",
      },

    ],
    image: summarize,
  },
  {
    name: "OwlEye Smart Control and Monitoring Application",
    description:
      "The IoT system designed to enhance energy management efficiency and reliability, offering real-time monitoring and control over various infrastructure devices.",
    tags: [
      {
        name: "Angular",
        color: "blue-text-gradient",
      },
      {
        name: "PostgreSQL",
        color: "green-text-gradient",
      },
      {
        name: "Java Spring Boot,",
        color: "orange-text-gradient",
      },
      {
        name: "AWS",
        color: "white-text-gradient",
      },
    ],
    image: chat,
    deployment_link: "https://projects-portfolio-omega.vercel.app/iot_platform",
  },
  {
    name: "Flight Schedule Application",
    description:
      "Developed and maintained a flight schedule system that simulates ticket inquiries and bookings" + " " +
      "Debugged software issues and performed problem resolutions to meet project deadlines",
    tags: [
      {
        name: "C#",
        color: "blue-text-gradient",
      },
      {
        name: ".NET MAUI",
        color: "green-text-gradient",
      },
      {
        name: "ASP.NET",
        color: "pink-text-gradient",
      },
      {
        name: "MySQL",
        color: "green-pink-gradient",
      },
      {
        name: "Azure",
        color: "orange-text-gradient",
      },

    ],
    image: plane,
  },
  {
    name: "Energy Consumption Application",
    description:
      "It tracks and reports the annual electricity energy consumption figures in different industry, offering a comprehensive view of the energy landscape in some regions",
    tags: [
      {
        name: "Angular",
        color: "blue-text-gradient",
      },
      {
        name: "Java Spring Boot",
        color: "green-text-gradient",
      },
      {
        name: "MySQL",
        color: "pink-text-gradient",
      },
      {
        name: "Ngnix",
        color: "orange-text-gradient",
      },
      {
        name: "ECharts",
        color: "pink-text-gradient",
      },
    ],
    image: energy,
    deployment_link: "https://projects-portfolio-omega.vercel.app/big_data",
  },
];

export { services, technologies, experiences, testimonials, projects };

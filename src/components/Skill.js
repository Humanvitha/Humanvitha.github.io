
import React from "react";
import { motion } from "framer-motion";

const Skills = ({ name, description, x, y }) => {
  return (
    <motion.div
      className="flex items-center justify-center rounded-full font-semibold
      bg-dark text-light py-3 px-6 shadow-dark cursor-default absolute
      dark:text-dark dark:bg-light lg:py-2 lg:px-4 md:text-sm
      md:py-1.5 md:px-3 xs:bg-transparent xs:dark:bg-transparent
      xs:text-dark xs:dark:text-light xs:font-bold"
      whileHover={{ scale: 1.1 }}
      initial={{ x: 0, y: 0 }}
      whileInView={{
        x: x,
        y: y,
        transition: { duration: 1.5 },
      }}
      viewport={{ once: true }}
      title={description}
    >
      {name}
    </motion.div>
  );
};

const coreSkills = [
  {
    name: "Python",
    x: "-25vw",
    y: "5vw",
    description:
      "Backend applications, intelligent automation, data processing, and AI integration.",
  },
  {
    name: "Java",
    x: "-10vw",
    y: "-10vw",
    description:
      "Object-oriented programming, backend development, and enterprise applications.",
  },
  {
    name: "JavaScript",
    x: "22vw",
    y: "6vw",
    description:
      "Interactive web applications and full-stack software development.",
  },
  {
    name: "React",
    x: "0vw",
    y: "12vw",
    description:
      "Reusable components, responsive interfaces, and frontend architecture.",
  },
  {
    name: "REST APIs",
    x: "-22vw",
    y: "-15vw",
    description:
      "Backend API development, enterprise integrations, and API validation.",
  },
  {
    name: "Automation",
    x: "15vw",
    y: "-12vw",
    description:
      "Engineering tools, automated workflows, and end-to-end system validation.",
  },
  {
    name: "SQL",
    x: "-24vw",
    y: "18vw",
    description:
      "Database querying, financial data validation, and data analysis.",
  },
  {
    name: "Applied AI",
    x: "25vw",
    y: "18vw",
    description:
      "LLM integration, computer vision, and intelligent software solutions.",
  },
  {
    name: "AWS",
    x: "10vw",
    y: "-20vw",
    description:
      "Cloud computing, application infrastructure, and cloud-based services.",
  },
  {
    name: "GCP",
    x: "-30vw",
    y: "-5vw",
    description:
      "Google Cloud Certified Associate Cloud Engineer.",
  },
];

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      "Python",
      "Java",
      "Kotlin",
      "JavaScript",
      "TypeScript",
      "SQL",
      "C++",
      "C",
      "VBA",
    ],
  },
  {
    title: "Backend & Distributed Systems",
    skills: [
      "REST APIs",
      "GraphQL",
      "Node.js",
      "Django",
      "Microservices",
      "Event-Driven Architecture",
      "Asynchronous Processing",
      "WebSockets",
      "System Design",
      "Concurrency",
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      "React.js",
      "Next.js",
      "Angular",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Zustand",
      "Drupal",
      "Responsive Design",
      "WCAG Accessibility",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS",
      "Google Cloud",
      "Docker",
      "CI/CD",
      "Git",
      "GitHub",
      "GitLab",
      "Gerrit",
      "Netlify",
      "Vercel",
    ],
  },
  {
    title: "Databases & Data Processing",
    skills: [
      "Oracle",
      "MySQL",
      "MongoDB",
      "DynamoDB",
      "SQL Query Optimization",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Validation",
    ],
  },
  {
    title: "Applied AI & Machine Learning",
    skills: [
      "GPT / LLM Integration",
      "Prompt Engineering",
      "LLM Output Validation",
      "OpenCV",
      "Computer Vision",
      "Image Preprocessing",
      "Scikit-learn",
      "Deep Neural Networks",
      "MobileNet",
      "Caffe",
      "Transfer Learning",
    ],
  },
  {
    title: "Quality Engineering & Reliability",
    skills: [
      "Playwright",
      "Selenium",
      "Cypress",
      "Jest",
      "React Testing Library",
      "Postman",
      "API Testing",
      "Integration Testing",
      "Regression Testing",
      "End-to-End Testing",
      "Mobile Testing",
      "Application Monitoring",
      "Root Cause Analysis",
    ],
  },
  {
    title: "Engineering Practices & Tools",
    skills: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Agile / Scrum",
      "Code Reviews",
      "GitHub Copilot",
      "Jira",
      "Confluence",
      "Jupyter Notebook",
      "TSYS Mainframe",
      "Secure Software Development",
    ],
  },
];

const SkillCategory = ({ title, skills, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: (index % 2) * 0.1,
      }}
      viewport={{ once: true }}
      className="rounded-2xl border border-solid border-dark/20
      dark:border-light/20 bg-light dark:bg-dark p-6
      shadow-md hover:shadow-xl transition-shadow duration-300 sm:p-4"
    >
      <h3 className="text-xl font-bold mb-5 dark:text-light sm:text-lg">
        {title}
      </h3>

      <div className="flex flex-wrap gap-2.5">
        {skills.map((skill) => (
          <motion.span
            key={skill}
            whileHover={{ scale: 1.05 }}
            className="px-3 py-1.5 rounded-lg text-sm font-medium
            bg-dark/5 text-dark dark:bg-light/10 dark:text-light
            border border-solid border-dark/10 dark:border-light/10
            cursor-default"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

const Skill = () => {
  return (
    <section aria-labelledby="skills-heading">
      <h2
        id="skills-heading"
        className="font-bold text-8xl mt-32 w-full text-center
        md:text-6xl md:mt-24 sm:text-5xl"
      >
        Skills
      </h2>

      {/* Animated Core Skills */}
      <div
        className="w-full h-screen relative flex items-center
        justify-center rounded-full bg-circularLight
        dark:bg-circularDark lg:bg-circularLightLg
        lg:dark:bg-circularDarkLg md:bg-circularLightMd
        md:dark:bg-circularDarkMd sm:bg-circularLightSm
        sm:dark:bg-circularDarkSm lg:h-[80vh]
        sm:h-[60vh] xs:h-[50vh] md:!hidden"
      >
        {/* Center Item */}
        <motion.div
          className="flex items-center justify-center rounded-full
          font-semibold bg-dark text-light p-8 shadow-dark
          cursor-default dark:text-dark dark:bg-light
          lg:p-6 md:p-4 xs:text-xs xs:p-2"
          whileHover={{ scale: 1.1 }}
        >
          Software Engineer
        </motion.div>

        {coreSkills.map((skill) => (
          <Skills key={skill.name} {...skill} />
        ))}
      </div>

      {/* Technical Expertise */}
      <div className="w-full mt-8 mb-16 md:mt-12">
        <h3 className="text-4xl font-bold text-center mb-4 md:text-3xl">
          Technical Expertise
        </h3>

        <p className="text-center font-medium text-dark/70
          dark:text-light/70 max-w-3xl mx-auto mb-10 sm:text-sm">
          Technologies and engineering practices I use to build,
          integrate, automate, and deliver reliable software systems.
        </p>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-1 sm:gap-4">
          {skillCategories.map((category, index) => (
            <SkillCategory
              key={category.title}
              title={category.title}
              skills={category.skills}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skill;

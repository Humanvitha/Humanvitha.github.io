
import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import ListIcon from "./ListIcon";

const Details = ({
  position,
  company,
  companyLink,
  time,
  address,
  work,
}) => {
  const ref = useRef(null);

  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-start justify-between md:w-[80%]"
    >
      <ListIcon />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
        viewport={{ once: true }}
        className="w-full"
      >
        <h3 className="font-bold text-2xl sm:text-xl xs:text-lg">
          {position}&nbsp;
          <a
            href={companyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary dark:text-primaryDark"
          >
            @{company}
          </a>
        </h3>

        <span className="font-medium text-dark/75 dark:text-light/75 xs:text-sm">
          {time} | {address}
        </span>

        <ul className="list-disc pl-5 mt-4 space-y-3 font-medium w-full md:text-sm leading-relaxed text-left">
          {work.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </motion.div>
    </li>
  );
};

const experiences = [
  {
    position: "Software Development Engineer in Test",
    company: "Barclays",
    companyLink: "https://www.barclays.com/",
    time: "July 2025 - Present",
    address: "USA",
    work: [
      "Designed and developed a Python-based document validation application with backend APIs and server-side business logic, integrating OpenCV and GPT to compare credit card packaging text, images, barcodes, and layouts.",

      "Reduced document comparison and reporting time from 2 hours to under 1 minute through image preprocessing, automated discrepancy detection, structured Excel reports, and annotated PDFs.",

      "Integrated GPT using structured prompts and response validation, developing reusable internal engineering tools adopted by 5 engineers.",

      "Engineered VBA-based automation workflows to validate 100,000+ credit card transactions against TSYS reward configurations and business rules, reducing multi-day validation cycles to under an hour and accelerating reward-option availability from 2 weeks to 1 week.",

      "Developed reusable Python utilities to analyze TSYS configuration changes, compare historical and updated scripts, and identify regression risks before production releases.",

      "Increased automated test coverage from 40% to 80% and reduced production defect leakage from 40% to 10% through end-to-end validation across web and mobile applications, REST APIs, backend services, and mainframe systems.",

      "Investigated production data discrepancies using SQL and cross-system debugging, validating API integrations, financial calculations, and corrective changes.",

      "Collaborated with engineering, product, and compliance teams on CI/CD, deployment validation, regulatory requirements, sensitive-data masking, and secure log handling.",
    ],
  },
  {
    position: "Software Engineer Intern",
    company: "WalletGyde",
    companyLink: "https://walletgyde.com/",
    time: "June 2024 - December 2024",
    address: "Denver, CO",
    work: [
      "Modernized a FinTech application from Bubble.io to Next.js, developing reusable frontend components and integrating REST APIs with DynamoDB-backed data workflows.",

      "Developed a Personal Loan Calculator with real-time financial estimations and input validation, contributing to 300+ customer leads.",

      "Evaluated AI and machine learning approaches for personalized financial product recommendations and customer matchmaking.",

      "Deployed application updates using Netlify and validated frontend, API, and database integrations to support reliable application functionality.",
    ],
  },
  {
    position: "Graduate Assistant - Data & Web Systems",
    company: "California State University, Long Beach",
    companyLink: "https://www.csulb.edu/",
    time: "March 2024 - May 2025",
    address: "Long Beach, CA",
    work: [
      "Maintained and streamlined research data management workflows, achieving 99% data integrity across academic datasets.",

      "Modernized a Drupal-based content management platform to streamline course and internship workflows, contributing to a 25% increase in student participation.",
    ],
  },
  {
    position: "Front-End Developer",
    company: "Tata Consultancy Services",
    companyLink: "https://www.tcs.com/",
    time: "July 2021 - August 2023",
    address: "India",
    work: [
      "Developed responsive React.js applications for Lloyds Bank's customer-facing and internal banking platforms, implementing reusable UI components, state management, and REST API integrations, contributing to a 30% increase in client satisfaction.",

      "Designed and developed a React-based regulatory rate configuration application that transformed complex business requirements into structured forms and automatically generated JSON configuration files, reducing manual processing time by 60%.",

      "Engineered a reusable React component library adopted across multiple banking product lines, standardizing UI development and improving team development velocity by 25%.",

      "Owned Kotlin backend development for an internal project estimation platform, converting complex Excel-based effort and man-hour calculations into automated application workflows and reducing estimation time from days to hours.",

      "Integrated secure RESTful services with backend systems and collaborated on encryption and PKI-based security requirements to maintain data integrity across banking workflows.",

      "Improved frontend performance through lazy loading, code splitting, and bundle-size optimization, strengthening Core Web Vitals and reducing initial page-load times.",

      "Optimized code review and release workflows using Gerrit and GitHub, reducing review cycle time by 40% and shortening project delivery timelines by 30%.",

      "Developed unit and component tests using Jest and React Testing Library, contributing to a 40% reduction in production defects.",

      "Implemented WCAG 2.1 AA accessibility standards through semantic HTML, keyboard navigation, screen-reader support, and responsive cross-browser validation.",

      "Collaborated with backend engineers, quality engineers, and business stakeholders through Agile development, sprint planning, code reviews, and release activities.",
    ],
  },
  {
    position: "Industry 4.0 Intern",
    company: "Gustovalley Technovations",
    companyLink: "https://gustovalley.in/",
    time: "August 2020 - September 2020",
    address: "India",
    work: [
      "Developed web applications for IoT device management, focusing on device interaction, data handling, and system functionality.",

      "Designed IoT applications using Blynk to support home automation and user-friendly device control.",
    ],
  },
];

const Experience = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end center"],
  });

  return (
    <section
      className="my-32 md:my-24 sm:my-16"
      aria-labelledby="experience-heading"
    >
      <h2
        id="experience-heading"
        className="font-bold text-8xl mb-24 w-full text-center md:text-6xl xs:text-4xl md:mb-16"
      >
        Experience
      </h2>

      <div
        ref={ref}
        className="w-[85%] mx-auto relative lg:w-[90%] md:w-full"
      >
        {/* Animated Timeline */}
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute left-9 top-0 w-[4px] h-full bg-dark origin-top dark:bg-light md:w-[2px] md:left-[30px] xs:left-[20px]"
        />

        {/* Professional Experience */}
        <ul className="w-full flex flex-col items-start justify-between ml-4 xs:ml-2">
          {experiences.map((experience) => (
            <Details
              key={`${experience.company}-${experience.time}`}
              {...experience}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Experience;

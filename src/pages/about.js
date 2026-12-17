
import AnimatedText from "@/components/AnimatedText";
import Head from "next/head";
import React from "react";
import Layout from "@/components/Layout";
import Image from "next/image";
import profilePic from "../../public/images/aboutImage.png";
import { motion } from "framer-motion";
import Skill from "@/components/Skill";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import { ParticlesContainer } from "@/components/ParticlesContainer";

const About = () => {
  return (
    <>
      <Head>
        <title>About Me | Humanvitha Chinnam</title>
        <meta
          name="description"
          content="Learn about Humanvitha Chinnam, a Software Engineer with experience in full-stack development, backend engineering, enterprise systems, quality engineering, and applied AI."
        />
      </Head>

      <main className="flex w-full flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          {/* Main Container */}
          <div
            className="flex flex-col items-center justify-between w-full lg:flex-col rounded-br-2xl rounded-3xl border border-solid
            border-dark bg-light shadow-2xl p-12 dark:bg-dark dark:border-light lg:p-8 xs:rounded-2xl xs:rounded-br-3xl xs:p-4"
          >
            <AnimatedText
              text="About Me"
              className="!text-4xl xl:!text-4xl lg:!text-3xl md:!text-3xl sm:!text-2xl mb-8"
            />

            <div className="grid w-full grid-cols-8 gap-16 sm:gap-8">
              {/* Biography Section */}
              <div className="col-span-5 relative flex flex-col items-start justify-start xl:col-span-4 md:order-2 md:col-span-8">
                <ParticlesContainer />

                {/* Introduction */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="space-y-4"
                >
                  <p className="font-medium text-left leading-relaxed">
                    Hi, I&apos;m <strong>Humanvitha Chinnam</strong>, a
                    Software Engineer with over 3 years of experience
                    building enterprise applications, backend integrations,
                    and intelligent automation solutions across banking and
                    FinTech. I hold a Master&apos;s degree in Computer
                    Science from{" "}
                    <strong>
                      California State University, Long Beach
                    </strong>{" "}
                    and am a{" "}
                    <strong>
                      Google Cloud Certified Associate Cloud Engineer
                    </strong>.
                  </p>

                  <p className="font-medium text-left leading-relaxed">
                    My technical background spans{" "}
                    <strong>
                      Python, Java, Kotlin, JavaScript, TypeScript, and SQL
                    </strong>
                    , with experience in{" "}
                    <strong>
                      React, Next.js, Node.js, Django, REST APIs, and GraphQL
                    </strong>
                    . I have worked with databases including{" "}
                    <strong>Oracle, MySQL, MongoDB, and DynamoDB</strong>,
                    along with cloud platforms such as{" "}
                    <strong>AWS and Google Cloud</strong>.
                  </p>
                </motion.div>

                {/* Current Professional Experience */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="mt-4 space-y-4"
                >
                  <p className="font-medium text-left leading-relaxed">
                    Currently, I work as a{" "}
                    <strong>Software Development Engineer in Test</strong>{" "}
                    at <strong>Barclays</strong>, where I develop internal
                    engineering tools, AI-powered automation applications,
                    and end-to-end validation solutions for enterprise
                    credit card systems.
                  </p>

                  <p className="font-medium text-left leading-relaxed">
                    One of my key accomplishments is developing a
                    Python-based document validation application using{" "}
                    <strong>OpenCV, GPT, and backend APIs</strong>, reducing
                    document comparison and reporting time from{" "}
                    <strong>2 hours to under 1 minute</strong>. I have also
                    engineered automated workflows to validate over{" "}
                    <strong>100,000 financial transactions</strong>,
                    improve system reliability, and streamline complex
                    business processes.
                  </p>
                </motion.div>

                {/* Previous Professional Experience */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="mt-4 space-y-4"
                >
                  <p className="font-medium text-left leading-relaxed">
                    Previously, at{" "}
                    <strong>Tata Consultancy Services</strong>, I developed
                    customer-facing and internal banking applications for
                    Lloyds Bank, built reusable React component libraries,
                    automated regulatory workflows, and developed Kotlin
                    backend solutions to simplify complex business
                    calculations.
                  </p>

                  <p className="font-medium text-left leading-relaxed">
                    As a Software Engineer Intern at{" "}
                    <strong>WalletGyde</strong>, I contributed to modernizing
                    a FinTech platform using Next.js, REST APIs, and
                    DynamoDB. During my time as a Graduate Assistant at{" "}
                    <strong>CSULB</strong>, I worked on research data
                    management and web platform modernization.
                  </p>
                </motion.div>

                {/* Engineering Interests and Research */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="mt-4 space-y-4"
                >
                  <p className="font-medium text-left leading-relaxed">
                    Beyond my professional experience, I enjoy exploring{" "}
                    <strong>
                      distributed systems, cloud computing, computer vision,
                      and generative AI
                    </strong>
                    . My personal projects include full-stack e-commerce
                    platforms, real-time messaging applications, and
                    video-sharing systems. I have also co-authored research
                    on real-time face mask detection using computer vision,
                    published by <strong>Springer Nature</strong>.
                  </p>

                  <p className="font-medium text-left leading-relaxed">
                    What drives me as an engineer is the opportunity to
                    solve meaningful problems through technology. Whether
                    I&apos;m developing a new application, designing backend
                    workflows, improving system reliability, or automating
                    complex processes, I focus on building solutions that
                    are practical, maintainable, and impactful.
                  </p>
                </motion.div>
              </div>

              {/* Profile Image Section */}
              <motion.div
                className="col-span-3 relative h-max bg-light p-8 dark:bg-dark dark:border-light xl:col-span-4 md:order-1 md:col-span-8"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <Image
                  src={profilePic}
                  alt="Humanvitha Chinnam"
                  className="w-full h-auto rounded-2xl"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </motion.div>
            </div>
          </div>

          {/* Skills, Experience, and Education Sections */}
          <Skill />
          <Experience />
          <Education />
        </Layout>
      </main>
    </>
  );
};

export default About;

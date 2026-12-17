
import Head from "next/head";
import Layout from "@/components/Layout";
import profilePic from "../../public/images/homeImage.jpg";
import Image from "next/image";
import AnimatedText from "@/components/AnimatedText";
import Link from "next/link";
import { LinkArrow } from "@/components/Icons";
import { ParticlesContainer } from "@/components/ParticlesContainer";

export default function Home() {
  return (
    <>
      <Head>
        <title>Humanvitha Chinnam | Software Engineer</title>
        <meta
          name="description"
          content="Humanvitha Chinnam — Software Engineer with experience in full-stack development, backend integrations, quality engineering, and AI-powered automation."
        />
      </Head>

      <main className="flex items-center text-dark w-full min-h-screen dark:text-light">
        <Layout className="pt-0 md:pt-16 sm:pt-8">
          <div className="flex items-center justify-between w-full lg:flex-col rounded-br-2xl rounded-3xl border border-solid border-dark bg-light dark:bg-dark dark:border-light p-12 lg:p-8 xs:rounded-2xl xs:rounded-br-3xl xs:p-4 shadow-2xl">
            
            <div className="w-1/2 flex flex-col items-start self-start lg:w-full lg:text-left">
              <AnimatedText
                text="Hello! 👋🏻"
                className="!text-left !text-4xl xl:!text-4xl lg:!text-3xl md:!text-3xl sm:!text-2xl"
              />

              <AnimatedText
                text="I'm Humanvitha"
                className="!text-left !text-4xl xl:!text-4xl lg:!text-3xl md:!text-3xl sm:!text-2xl mt-2"
              />

              <div className="my-4 font-medium md:text-base sm:text-sm leading-relaxed text-left space-y-4">
                <p>
                  I&apos;m a Software Engineer who enjoys building reliable
                  applications, solving complex problems, and finding smarter
                  ways to automate everyday engineering challenges. My
                  experience spans enterprise banking and FinTech, combining
                  full-stack development, backend integrations, quality
                  engineering, and AI-powered automation.
                </p>

                <p>
                  Having worked across both software development and quality
                  engineering, I bring a balanced perspective to building
                  software that is not only functional but also scalable,
                  maintainable, and reliable. I&apos;m always curious about
                  how emerging technologies, particularly AI and cloud
                  computing, can improve the way we build and deliver software.
                </p>
              </div>

              <div className="flex items-center self-start mt-4 lg:self-start">
                <Link
                  aria-label="View Humanvitha's Resume"
                  name="Resume-Link"
                  href="/Humanvitha_Chinnam_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center bg-dark text-light dark:bg-light dark:text-dark p-2.5 px-6 rounded-lg text-lg font-semibold hover:bg-light hover:text-dark border-2 border-solid border-transparent hover:border-dark dark:hover:border-light dark:hover:bg-dark dark:hover:text-light transition-colors md:p-2 md:px-4 md:text-base"
                >
                  Resume <LinkArrow className="w-6 ml-1" />
                </Link>
              </div>
            </div>

            <div className="w-1/2 md:w-full relative mt-6 lg:mt-4">
              <ParticlesContainer />

              <Image
                src={profilePic}
                alt="Humanvitha Chinnam"
                className="w-full h-auto rounded-lg transition-image"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
              />
            </div>

          </div>
        </Layout>
      </main>
    </>
  );
}

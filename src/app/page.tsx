import ProjectIndex from "./project/page";
import IconLinksSection from "./components/IconLinksSection";

export default function Home() {

  return (
    <main className="grid grid-cols-1 lg:grid-cols-8 gap-x-8 gap-y-6 max-w-[1700px] min-h-screen text-gray-900 p-6 dark:bg-stone-950 dark:text-zinc-100">
      <aside className="mb-4 col-span-8 lg:col-span-2 text-left">
        <h1 className="text-4xl font-bold mb-1">Zoe Chang</h1>
        <h2 className="title text-[21px] text-purple-800 mb-1 dark:text-purple-300">
          Frontend Developer
        </h2>
        <p className="text-base text-[17px] mb-4">
          I'm a product-minded frontend developer focused on building visually engaging, user-centered, and personalized digital experiences.
        </p>
        <p className="text-base text-[17px] mb-4">
          With 10+ years of experience across web and email development, I bring a versatile background that bridges technology, design, and marketing. I've helped teams streamline workflows, improve efficiency, and deliver customer-focused digital experiences at scale.
        </p>
        <p className="text-base text-[17px] mb-4">
          My experience spans building pixel-perfect, responsive, and accessible CMS-driven websites, landing pages, reusable UI components, and email templates, as well as supporting marketing automation, workflow optimization, and campaign execution.
        </p>
        <p className="text-base text-[17px] mb-5 pb-6 border-b-1 border-zinc-200">
          As my focus continues to evolve toward modern frontend development, I'm expanding my expertise in React.js, Next.js, and TypeScript while staying current with emerging technologies, AI-assisted development, and evolving industry best practices. I also bring a strong foundation in marketing technology and digital experience development.
        </p>
        <IconLinksSection />
      </aside>
      <section className="mb-16 col-span-8 lg:col-span-6">
        <h3 className="text-3xl font-semibold mb-4">Featured Projects</h3>
        <ProjectIndex />
      </section>
    </main>
  );
}

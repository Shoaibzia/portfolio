import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Notes from "@/components/Notes";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Shoaib Zia",
  alternateName: "Shoaib Zia",
  jobTitle: "Next.js Developer",
  url: "https://shoaibziadev.vercel.app",
  sameAs: [
    "https://www.linkedin.com/in/muhammadshoaibzia/",
    "https://github.com/Shoaibzia",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Nav />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Notes />
        <Footer />
        {/* <BackToTop /> */}
      </main>
    </>
  );
}

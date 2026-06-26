import { Navbar } from "@/components/navbar";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";

export default function Work() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <Projects />
        <Experience />
      </main>
      <Footer />
    </>
  );
}

import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Writeups } from "@/components/writeups";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Writeups />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

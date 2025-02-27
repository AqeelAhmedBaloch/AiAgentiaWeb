import Agent from "./components/Agent";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Perfect from "./components/Perfect";
import Section from "./components/Section";

export default function Home() {
  return (
    <>
      <Hero />
      <Section />
      <Agent/>
      <Perfect/>
      <ContactForm/>
      <Footer/>
    </>
  );
}

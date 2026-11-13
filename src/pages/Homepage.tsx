import About from "../components/About";
import Contacts from "../components/Contacts";
import Hero from "../components/Hero";
import Resume from "../components/Resume";
import Services from "../components/Services";

export default function HomePage() {
 return (
    <>
      <h1>
         Home page here
      </h1>
      <Hero />
      <About />
      <Services />
      <Resume />
      <Contacts />
    </>
 );
}
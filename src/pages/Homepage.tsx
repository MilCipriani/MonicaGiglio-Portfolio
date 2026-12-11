import heroBackground from "../assets/heroBackground2400px.webp";
import heroBackgroundPhone from "../assets/heroBackgroundPhone.webp";
import About from "../components/About";
import Contacts from "../components/Contacts";
import Hero from "../components/Hero";
import Resume from "../components/Resume";
import Services from "../components/Services";

export default function HomePage() {
 return (
    <div className="page-stack homepage">
      {/* 50rem mirrors --breakpoint-layout (CSS variables don't work in the media attribute). */}
      <picture className="homepage-backdrop">
        <source media="(width < 50rem)" srcSet={heroBackgroundPhone} />
        {/* High priority: the largest thing on the first screen (the LCP image). */}
        <img src={heroBackground} alt="" fetchPriority="high" />
      </picture>
      <Hero />
      <About />
      <Services />
      <Resume />
      <Contacts />
    </div>
 );
}

import Image from "next/image";
import HeroSlider from "./Components/HeroSlider";
import HowitsWorks from "./Components/HowItsWorks";
import Target from "./Components/WhoItsFor";
import Features from "./Components/Features";
import Testimonial from "./Components/Testimonial";
import Pricing from "./Components/Pricing";

export default function Home() {
  return (
    <>
    <section id="home">
      <HeroSlider/>
    </section>
    <section id="how-it-works">
      <HowitsWorks/>
    </section>
    <section id="who-its-for">
      <Target/>
    </section>
    <section id="features">
      <Features/>
    </section>
    <section id="testimonials">
      <Testimonial/>
    </section>
    <section id="pricing">
      <Pricing/>
    </section>
      
    </>
  );
}

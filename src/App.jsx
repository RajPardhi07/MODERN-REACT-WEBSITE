import { ScrollSmoother, ScrollTrigger } from 'gsap/all'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import gsap from 'gsap';
import MessageSection from './sections/MessageSection';
import FlavorSection from './sections/FlavorSection';
import { useGSAP } from '@gsap/react';
import NutritionSection from './sections/NutritionSection';
import BenefitSection from './sections/BenefitSection';
import TestimonialSection from './sections/TestimonialSection';
import FooterSection from './sections/FooterSection';


gsap.registerPlugin(ScrollTrigger, ScrollSmoother);



const App = () => {

  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true,
    });
  });

  return (
    <div>
      <Navbar />
      <div id='smooth-wrapper'>
        <div id='smooth-content'>
          <HeroSection />
          <MessageSection />
          <FlavorSection />
          <NutritionSection />

          <div>
            <BenefitSection />
            <TestimonialSection />
          </div>

          <FooterSection />
          <div className='h-dvh border bg-sky-300'>

          </div>

        </div>

      </div>



    </div>
  )
}

export default App
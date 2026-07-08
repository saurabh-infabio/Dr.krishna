import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import Credibility from './components/Credibility/Credibility.jsx';
import BrandPhilosophy from './components/BrandPhilosophy/BrandPhilosophy.jsx';
import About from './components/About/About.jsx';
import AdvisoryPractice from './components/AdvisoryPractice/AdvisoryPractice.jsx';
import WhyDr from './components/WhyDr/WhyDr.jsx';
import WhoWorksWith from './components/WhoWorksWith/WhoWorksWith.jsx';
import ThoughtLeadership from './components/ThoughtLeadership/ThoughtLeadership.jsx';
import Testimonial from './components/Testimonial/Testimonial.jsx';
import FinalCTA from './components/FinalCTA/FinalCTA.jsx';
import Footer from './components/Footer/Footer.jsx';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <Credibility />
        <BrandPhilosophy />
        <About />
        <AdvisoryPractice />
        <WhyDr />
        <WhoWorksWith />
        <ThoughtLeadership />
        <Testimonial />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;

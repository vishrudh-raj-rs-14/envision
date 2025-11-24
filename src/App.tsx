import Hero from './components/Hero';
import Problem from './components/Problem';
import Vision from './components/Vision';
import Industries from './components/Industries';
import Platform from './components/Platform';
import Technology from './components/Technology';
import Market from './components/Market';
import WhyUs from './components/WhyUs';
import Impact from './components/Impact';
import Traction from './components/Traction';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Background from './components/Background';
import MouseFollower from './components/MouseFollower';

function App() {
  return (
    <div className="min-h-screen bg-black text-white relative cursor-none">
      <MouseFollower />
      <Background />
      <div className="relative z-10 cursor-auto">
        <Hero />
        <Problem />
        <Vision />
        <Industries />
        <Platform />
        <Technology />
        <Market />
        <WhyUs />
        <Impact />
        <Traction />
        <Team />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;

import { useTheme } from './hooks/useAnimations';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InteractiveDemo from './components/InteractiveDemo';
import HowItWorks from './components/HowItWorks';
import Accessibility from './components/Accessibility';
import DashboardPreview from './components/DashboardPreview';
import ClosingCTA from './components/ClosingCTA';
import Footer from './components/Footer';

export default function App() {
  const { isDark, toggle } = useTheme();
  return (
    <>
      <Navbar isDark={isDark} toggle={toggle} />
      <main>
        <Hero isDark={isDark} />
        <InteractiveDemo isDark={isDark} />
        <HowItWorks isDark={isDark} />
        <Accessibility isDark={isDark} />
        <DashboardPreview />
        <ClosingCTA />
      </main>
      <Footer isDark={isDark} />
    </>
  );
}

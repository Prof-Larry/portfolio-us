import TopNav from './components/TopNav';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Footer from './components/Footer';
import './index.css';

export default function App() {
  return (
    <div style={{ background: '#080B09', minHeight: '100vh' }}>
      <TopNav />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Footer />
    </div>
  );
}

import Hero from './components/Hero';
import Chapter1 from './components/Chapter1';
import CTASection from './components/CTASection';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="noise-overlay" />
      <main>
        <Hero />
        <Chapter1 />
        <CTASection />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}

export default App;

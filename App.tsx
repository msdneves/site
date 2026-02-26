import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Products from './components/Products';
import Cases from './components/Cases';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-950 text-navy-100 overflow-x-hidden">
      {/* ===== Navigation ===== */}
      <Navbar />

      {/* ===== Main Content ===== */}
      <main>
        {/* Hero / Apresentação */}
        <Hero />

        {/* Sobre Mim */}
        <About />

        {/* Serviços */}
        <Services />

        {/* Produtos */}
        <Products />

        {/* Cases de Sucesso */}
        <Cases />

        {/* Contato */}
        <Contact />
      </main>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}

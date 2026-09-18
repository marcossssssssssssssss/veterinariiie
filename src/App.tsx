import { LanguageProvider } from '@/context/LanguageContext';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Highlights } from '@/components/Highlights';
import { Clinic } from '@/components/Clinic';
import { Services } from '@/components/Services';
import { CTA } from '@/components/CTA';
import { Contact } from '@/components/Contact';
import { InstagramSection } from '@/components/InstagramSection';
import { Footer } from '@/components/Footer';
import { NotFound } from '@/components/NotFound';

function App() {
  const isRoot = window.location.pathname === '/' || window.location.pathname === '';

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-sand-50">
        {isRoot ? (
          <>
            <Navbar />
            <main>
              <Hero />
              <Highlights />
              <Clinic />
              <Services />
              <CTA />
              <Contact />
              <InstagramSection />
            </main>
            <Footer />
          </>
        ) : (
          <NotFound />
        )}
      </div>
    </LanguageProvider>
  );
}

export default App;

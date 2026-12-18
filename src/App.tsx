import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SinaisSection } from './components/SinaisSection';
import { ServicosSection } from './components/ServicosSection';
import { ProcessoSection } from './components/ProcessoSection';
import { SobreSection } from './components/SobreSection';
import { FaqSection } from './components/FaqSection';
import { AgendamentoSection } from './components/AgendamentoSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedSigns, setSelectedSigns] = useState<string[]>([]);

  const handleToggleSign = (title: string) => {
    setSelectedSigns((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title],
    );
  };

  return (
    <div className="min-h-screen bg-linen text-ink">
      <Navbar />
      <main>
        <Hero />
        <SinaisSection selectedSigns={selectedSigns} onToggleSign={handleToggleSign} />
        <ServicosSection />
        <ProcessoSection />
        <SobreSection />
        <FaqSection />
        <AgendamentoSection
          selectedSigns={selectedSigns}
          onClearSigns={() => setSelectedSigns([])}
        />
      </main>
      <Footer />
    </div>
  );
}

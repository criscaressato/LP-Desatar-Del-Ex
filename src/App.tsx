/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Concept } from './components/Concept';
import { Unlock } from './components/Unlock';
import { ForWhom } from './components/ForWhom';
import { Expectations } from './components/Expectations';
import { Solution } from './components/Solution';
import { Testimonials } from './components/Testimonials';
import { Bonuses } from './components/Bonuses';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { LegalModal } from './components/LegalModal';
import { ExitIntentPopup } from './components/ExitIntentPopup';

export default function App() {
  const [activeModal, setActiveModal] = useState<'terms' | 'privacy' | null>(null);

  return (
    <main className="custom-scrollbar pt-20 md:pt-0 bg-zinc-950 min-h-screen">
      <Navbar onCtaClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} />
      <Hero onCtaClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} />
      <Problem />
      <Concept />
      <Unlock />
      <ForWhom />
      <Expectations />
      <Solution />
      <Testimonials />
      <Bonuses />
      <Pricing />
      <FAQ />
      <ExitIntentPopup />

      <footer className="py-12 px-6 bg-zinc-950 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-black uppercase tracking-tighter">
            DESATAR <span className="text-brand-red">DO EX</span>
          </div>
          
          <div className="flex gap-8 font-mono text-xs font-bold uppercase tracking-widest">
            <button onClick={() => setActiveModal('terms')} className="hover:text-brand-red transition-colors">
              Termos de Uso
            </button>
            <button onClick={() => setActiveModal('privacy')} className="hover:text-brand-red transition-colors">
              Privacidade
            </button>
          </div>

          <div className="text-zinc-600 font-mono text-[10px] uppercase tracking-widest">
            © 2026 DESATAR DO EX. TODOS OS DIREITOS RESERVADOS.
          </div>
        </div>
      </footer>

      <LegalModal 
        isOpen={activeModal === 'terms'} 
        onClose={() => setActiveModal(null)} 
        title="Termos de Uso"
      >
        <p>Ao adquirir o guia Desatar do Ex, você concorda que:</p>
        <ul>
          <li>O conteúdo é para fins educacionais e de entretenimento.</li>
          <li>Não substituímos acompanhamento psicológico profissional.</li>
          <li>Os resultados variam de acordo com o comprometimento individual.</li>
          <li>O compartilhamento ilegal do conteúdo resultará em medidas judiciais.</li>
        </ul>
        <p>Este guia foi criado para empoderar você, mas a execução do método depende exclusivamente da sua vontade de mudar.</p>
      </LegalModal>

      <LegalModal 
        isOpen={activeModal === 'privacy'} 
        onClose={() => setActiveModal(null)} 
        title="Política de Privacidade"
      >
        <p>Sua privacidade é nossa prioridade absoluta:</p>
        <ul>
          <li>Seus dados nunca serão vendidos para terceiros.</li>
          <li>Utilizamos criptografia de ponta a ponta para processar pagamentos.</li>
          <li>Você pode solicitar a exclusão de seus dados a qualquer momento.</li>
          <li>Coletamos apenas o necessário para entregar o melhor conteúdo para você.</li>
        </ul>
        <p>Fique tranquilo(a), seu segredo está guardado com a gente.</p>
      </LegalModal>
    </main>
  );
}

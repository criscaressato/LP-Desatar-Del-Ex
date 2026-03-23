import { useState } from "react";
import { LegalModal } from "./LegalModal";

export const Footer = () => {
  const [modalType, setModalType] = useState<"terms" | "privacy" | null>(null);
  const termsContent = (<div className="space-y-4"><p><strong>1. Aceptación</strong><br />Al adquirir, aceptas estos términos.</p><p><strong>2. Uso</strong><br />Acceso personal e intransferible.</p><p><strong>3. Garantía</strong><br />7 días incondicionales.</p></div>);
  const privacyContent = (<div className="space-y-4"><p><strong>1. Datos</strong><br />Recopilamos nombre y correo electrónico para la entrega.</p><p><strong>2. Seguridad</strong><br />Pagos procesados por plataformas seguras.</p></div>);

  return (
    <footer className="py-20 px-6 border-t border-white/5 text-center bg-zinc-950">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xl font-bold tracking-tighter text-white">Desatar del Ex</div>
        <p className="text-zinc-600 text-[10px] uppercase tracking-[0.3em]">© 2026 Todos los derechos reservados.</p>
        <div className="flex gap-8 text-zinc-500 text-[10px] uppercase tracking-widest font-bold">
          <button onClick={() => setModalType("terms")} className="hover:text-white transition-colors">Términos</button>
          <button onClick={() => setModalType("privacy")} className="hover:text-white transition-colors">Privacidad</button>
        </div>
      </div>
      <LegalModal isOpen={modalType === "terms"} onClose={() => setModalType(null)} title="Términos de Uso">
        {termsContent}
      </LegalModal>
      <LegalModal isOpen={modalType === "privacy"} onClose={() => setModalType(null)} title="Política de Privacidad">
        {privacyContent}
      </LegalModal>
    </footer>
  );
};

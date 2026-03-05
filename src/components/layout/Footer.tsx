import { Link } from "react-router-dom";
import logoFooter from "@/assets/logo-footer.png";
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from "lucide-react";

const Footer = () => (
  <footer className="bg-[#efefef] text-foreground" style={{ borderTop: "5px solid #000" }}>
    <div className="container py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <div className="bg-secondary rounded-md inline-block px-3 py-2 mb-4">
          <img src={logoFooter} alt="Casa da Arte" className="h-12 w-auto" />
        </div>
        <p className="text-sm leading-relaxed">Sua loja completa de materiais artísticos. Qualidade e variedade para artistas de todos os níveis.</p>
        <div className="flex items-center gap-2 mt-4 text-sm"><Phone className="h-4 w-4" /> (11) 3456-7890</div>
        <div className="flex items-center gap-2 mt-2 text-sm"><Mail className="h-4 w-4" /> contato@casadaarte.com.br</div>
        <div className="flex items-center gap-2 mt-2 text-sm"><MapPin className="h-4 w-4" /> São Paulo, SP</div>
      </div>
      <div>
        <h4 className="font-semibold mb-4">Institucional</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/atacado" className="hover:underline">Atacado</Link></li>
          <li><a href="#" className="hover:underline">Sobre nós</a></li>
          <li><a href="#" className="hover:underline">Política de Privacidade</a></li>
          <li><a href="#" className="hover:underline">Termos de Uso</a></li>
          <li><a href="#" className="hover:underline">Trocas e Devoluções</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-4">Atendimento</h4>
        <ul className="space-y-2 text-sm">
          <li><a href="#" className="hover:underline">Central de Ajuda</a></li>
          <li><a href="#" className="hover:underline">Rastrear Pedido</a></li>
          <li><a href="#" className="hover:underline">Fale Conosco</a></li>
          <li><Link to="/conta" className="hover:underline">Minha Conta</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-4">Formas de Pagamento</h4>
        <div className="flex flex-wrap gap-3 items-center">
          {[
            { name: "Visa", svg: <svg viewBox="0 0 48 32" className="h-8 w-12"><rect width="48" height="32" rx="4" fill="#1A1F71"/><text x="24" y="20" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold" fontFamily="sans-serif">VISA</text></svg> },
            { name: "Mastercard", svg: <svg viewBox="0 0 48 32" className="h-8 w-12"><rect width="48" height="32" rx="4" fill="#000"/><circle cx="19" cy="16" r="10" fill="#EB001B"/><circle cx="29" cy="16" r="10" fill="#F79E1B"/><path d="M24 8.8a10 10 0 010 14.4 10 10 0 000-14.4z" fill="#FF5F00"/></svg> },
            { name: "Elo", svg: <svg viewBox="0 0 48 32" className="h-8 w-12"><rect width="48" height="32" rx="4" fill="#000"/><text x="24" y="20" textAnchor="middle" fill="#FFD500" fontSize="14" fontWeight="bold" fontFamily="sans-serif">elo</text></svg> },
            { name: "Amex", svg: <svg viewBox="0 0 48 32" className="h-8 w-12"><rect width="48" height="32" rx="4" fill="#006FCF"/><text x="24" y="20" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold" fontFamily="sans-serif">AMEX</text></svg> },
            { name: "Pix", svg: <svg viewBox="0 0 48 32" className="h-8 w-12"><rect width="48" height="32" rx="4" fill="#32BCAD"/><text x="24" y="20" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold" fontFamily="sans-serif">PIX</text></svg> },
            { name: "Boleto", svg: <svg viewBox="0 0 48 32" className="h-8 w-12"><rect width="48" height="32" rx="4" fill="#333"/><g fill="#fff">{[6,10,13,16,18,22,25,28,30,34,37,40].map((x,i)=><rect key={i} x={x} y="6" width={i%3===0?2:1} height="20"/>)}</g></svg> },
          ].map(p => (
            <span key={p.name} title={p.name} className="inline-flex">{p.svg}</span>
          ))}
        </div>
        <h4 className="font-semibold mt-6 mb-3">Redes Sociais</h4>
        <div className="flex gap-3">
          <a href="#" aria-label="Instagram" className="hover:opacity-70 transition-opacity"><Instagram className="h-5 w-5" /></a>
          <a href="#" aria-label="Facebook" className="hover:opacity-70 transition-opacity"><Facebook className="h-5 w-5" /></a>
          <a href="#" aria-label="YouTube" className="hover:opacity-70 transition-opacity"><Youtube className="h-5 w-5" /></a>
          <a href="https://pinterest.com" aria-label="Pinterest" className="hover:opacity-70 transition-opacity">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 0a12 12 0 00-4.37 23.17c-.1-.94-.2-2.4.04-3.44l1.4-5.96s-.36-.72-.36-1.78c0-1.67.97-2.91 2.17-2.91 1.02 0 1.52.77 1.52 1.7 0 1.03-.66 2.58-1 4.01-.28 1.2.6 2.18 1.79 2.18 2.14 0 3.78-2.26 3.78-5.52 0-2.89-2.07-4.9-5.04-4.9-3.43 0-5.44 2.57-5.44 5.23 0 1.04.4 2.15.9 2.75a.36.36 0 01.08.35l-.33 1.36c-.05.22-.18.27-.41.16-1.55-.72-2.52-2.99-2.52-4.81 0-3.92 2.85-7.52 8.2-7.52 4.31 0 7.66 3.07 7.66 7.17 0 4.28-2.7 7.72-6.44 7.72-1.26 0-2.44-.65-2.84-1.42l-.77 2.95c-.28 1.08-1.04 2.43-1.55 3.26A12 12 0 1012 0z"/></svg>
          </a>
        </div>
      </div>
    </div>
    <div className="border-t border-foreground/10 py-4">
      <p className="text-center text-xs">© 2026 Casa da Arte — Todos os direitos reservados. CNPJ: 00.000.000/0001-00</p>
    </div>
  </footer>
);

export default Footer;

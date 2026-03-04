import { Link } from "react-router-dom";
import logoFooter from "@/assets/logo-footer.png";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-footer-bg text-footer-fg">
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
        <h4 className="font-semibold mb-4 text-primary-foreground">Institucional</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/atacado" className="hover:underline">Atacado</Link></li>
          <li><a href="#" className="hover:underline">Sobre nós</a></li>
          <li><a href="#" className="hover:underline">Política de Privacidade</a></li>
          <li><a href="#" className="hover:underline">Termos de Uso</a></li>
          <li><a href="#" className="hover:underline">Trocas e Devoluções</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-4 text-primary-foreground">Atendimento</h4>
        <ul className="space-y-2 text-sm">
          <li><a href="#" className="hover:underline">Central de Ajuda</a></li>
          <li><a href="#" className="hover:underline">Rastrear Pedido</a></li>
          <li><a href="#" className="hover:underline">Fale Conosco</a></li>
          <li><Link to="/conta" className="hover:underline">Minha Conta</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-4 text-primary-foreground">Formas de Pagamento</h4>
        <div className="flex flex-wrap gap-2 text-xs">
          {["Visa", "Master", "Elo", "Amex", "Pix", "Boleto"].map(p => (
            <span key={p} className="bg-white/10 px-2 py-1 rounded">{p}</span>
          ))}
        </div>
        <h4 className="font-semibold mt-6 mb-3 text-primary-foreground">Redes Sociais</h4>
        <div className="flex gap-3 text-sm">
          {["Instagram", "Facebook", "YouTube", "Pinterest"].map(r => (
            <a key={r} href="#" className="hover:underline">{r}</a>
          ))}
        </div>
      </div>
    </div>
    <div className="border-t border-white/10 py-4">
      <p className="text-center text-xs">© 2026 Casa da Arte — Todos os direitos reservados. CNPJ: 00.000.000/0001-00</p>
    </div>
  </footer>
);

export default Footer;

import { Truck, CreditCard, Percent, Store } from "lucide-react";

const benefits = [
  { icon: Truck, text: "Envio para todo Brasil" },
  { icon: CreditCard, text: "Pix, Boleto e Cartão" },
  { icon: Percent, text: "Até 12x sem juros" },
  { icon: Store, text: "Preço especial Atacado" },
];

const TopBar = () => (
  <div className="bg-topbar-bg text-topbar-fg py-1.5 text-xs hidden md:block">
    <div className="container flex items-center justify-center gap-8">
      {benefits.map((b, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <b.icon className="h-3.5 w-3.5" />
          {b.text}
        </span>
      ))}
    </div>
  </div>
);

export default TopBar;

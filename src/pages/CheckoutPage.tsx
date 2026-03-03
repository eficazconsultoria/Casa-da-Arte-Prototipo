import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import Layout from "@/components/layout/Layout";
import { Check } from "lucide-react";

type Step = "dados" | "endereco" | "pagamento";

const CheckoutPage = () => {
  const { items, totalPrice, couponDiscount, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("dados");
  const [payMethod, setPayMethod] = useState("pix");

  const steps: { key: Step; label: string }[] = [
    { key: "dados", label: "Dados Pessoais" },
    { key: "endereco", label: "Endereço e Entrega" },
    { key: "pagamento", label: "Pagamento" },
  ];

  const currentIdx = steps.findIndex(s => s.key === step);

  const handleFinish = () => {
    clearCart();
    navigate("/pedido-confirmado");
  };

  if (items.length === 0) {
    navigate("/carrinho");
    return null;
  }

  return (
    <Layout>
      <div className="container py-6 max-w-3xl">
        <h1 className="text-2xl font-bold mb-6">Checkout</h1>

        {/* Steps indicator */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={s.key} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i <= currentIdx ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                {i < currentIdx ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <span className={`text-sm hidden sm:inline ${i <= currentIdx ? "font-medium" : "text-muted-foreground"}`}>{s.label}</span>
              {i < steps.length - 1 && <div className="w-8 h-px bg-border" />}
            </div>
          ))}
        </div>

        {step === "dados" && (
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="text-sm font-medium block mb-1">Nome completo</label>
                <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
              <div><label className="text-sm font-medium block mb-1">CPF</label>
                <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
              <div><label className="text-sm font-medium block mb-1">E-mail</label>
                <input type="email" className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
              <div><label className="text-sm font-medium block mb-1">Telefone</label>
                <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
            </div>
            <button onClick={() => setStep("endereco")} className="bg-primary text-primary-foreground px-8 py-2.5 rounded-md text-sm font-medium hover:opacity-90">
              Continuar
            </button>
          </div>
        )}

        {step === "endereco" && (
          <div className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-4">
              <div><label className="text-sm font-medium block mb-1">CEP</label>
                <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
              <div className="sm:col-span-2"><label className="text-sm font-medium block mb-1">Rua</label>
                <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
              <div><label className="text-sm font-medium block mb-1">Número</label>
                <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
              <div><label className="text-sm font-medium block mb-1">Complemento</label>
                <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
              <div><label className="text-sm font-medium block mb-1">Bairro</label>
                <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
              <div><label className="text-sm font-medium block mb-1">Cidade</label>
                <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
              <div><label className="text-sm font-medium block mb-1">Estado</label>
                <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
            </div>
            <div className="border rounded-md p-4">
              <p className="text-sm font-medium mb-2">Opções de entrega</p>
              <label className="flex items-center gap-3 p-3 border rounded-md cursor-pointer hover:bg-secondary">
                <input type="radio" name="shipping" defaultChecked /> <div><p className="text-sm font-medium">PAC — R$ 18,90</p><p className="text-xs text-muted-foreground">8 a 12 dias úteis</p></div>
              </label>
              <label className="flex items-center gap-3 p-3 border rounded-md cursor-pointer hover:bg-secondary mt-2">
                <input type="radio" name="shipping" /> <div><p className="text-sm font-medium">SEDEX — R$ 32,50</p><p className="text-xs text-muted-foreground">3 a 5 dias úteis</p></div>
              </label>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep("dados")} className="border px-6 py-2.5 rounded-md text-sm font-medium hover:bg-secondary">Voltar</button>
              <button onClick={() => setStep("pagamento")} className="bg-primary text-primary-foreground px-8 py-2.5 rounded-md text-sm font-medium hover:opacity-90">Continuar</button>
            </div>
          </div>
        )}

        {step === "pagamento" && (
          <div className="space-y-4">
            <div className="space-y-2">
              {[
                { key: "pix", label: "Pix", desc: "5% de desconto — aprovação imediata" },
                { key: "boleto", label: "Boleto Bancário", desc: "5% de desconto — até 3 dias úteis" },
                { key: "cartao", label: "Cartão de Crédito", desc: "Até 12x sem juros" },
              ].map(m => (
                <label key={m.key} className={`flex items-center gap-3 p-4 border rounded-md cursor-pointer hover:bg-secondary ${payMethod === m.key ? "border-primary" : ""}`}>
                  <input type="radio" name="pay" checked={payMethod === m.key} onChange={() => setPayMethod(m.key)} />
                  <div><p className="text-sm font-medium">{m.label}</p><p className="text-xs text-muted-foreground">{m.desc}</p></div>
                </label>
              ))}
            </div>
            {payMethod === "cartao" && (
              <div className="grid sm:grid-cols-2 gap-4 border rounded-md p-4">
                <div className="sm:col-span-2"><label className="text-sm font-medium block mb-1">Número do cartão</label>
                  <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none" /></div>
                <div><label className="text-sm font-medium block mb-1">Validade</label>
                  <input placeholder="MM/AA" className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none" /></div>
                <div><label className="text-sm font-medium block mb-1">CVV</label>
                  <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none" /></div>
                <div className="sm:col-span-2"><label className="text-sm font-medium block mb-1">Nome no cartão</label>
                  <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none" /></div>
                <div><label className="text-sm font-medium block mb-1">Parcelas</label>
                  <select className="w-full border rounded-md px-3 py-2.5 text-sm bg-background">
                    {Array.from({ length: 12 }, (_, i) => {
                      const total = totalPrice - couponDiscount;
                      return <option key={i} value={i + 1}>{i + 1}x de R$ {(total / (i + 1)).toFixed(2)}</option>;
                    })}
                  </select>
                </div>
              </div>
            )}
            <div className="border rounded-md p-4">
              <h3 className="font-bold mb-2">Resumo do pedido</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><span>R$ {totalPrice.toFixed(2)}</span></div>
                {couponDiscount > 0 && <div className="flex justify-between text-whatsapp"><span>Desconto</span><span>-R$ {couponDiscount.toFixed(2)}</span></div>}
                <div className="flex justify-between"><span>Frete</span><span>R$ 18,90</span></div>
                <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                  <span>Total</span><span>R$ {(totalPrice - couponDiscount + 18.9).toFixed(2)}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep("endereco")} className="border px-6 py-2.5 rounded-md text-sm font-medium hover:bg-secondary">Voltar</button>
              <button onClick={handleFinish} className="bg-primary text-primary-foreground px-8 py-2.5 rounded-md text-sm font-medium hover:opacity-90">Finalizar compra</button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CheckoutPage;

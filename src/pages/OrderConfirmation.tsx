import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import Layout from "@/components/layout/Layout";

const OrderConfirmation = () => (
  <Layout>
    <div className="container py-20 text-center max-w-lg mx-auto">
      <CheckCircle className="h-16 w-16 text-whatsapp mx-auto mb-4" />
      <h1 className="text-2xl font-bold mb-2">Pedido realizado com sucesso!</h1>
      <p className="text-muted-foreground mb-1">Obrigado pela sua compra na Casa da Arte.</p>
      <p className="text-sm text-muted-foreground mb-6">Número do pedido: <strong>#CDA-{Math.floor(Math.random() * 90000 + 10000)}</strong></p>
      <p className="text-sm mb-6">Você receberá um e-mail com os detalhes do pedido e rastreamento.</p>
      <div className="flex gap-3 justify-center">
        <Link to="/" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-md text-sm font-medium hover:opacity-90">Voltar à loja</Link>
        <Link to="/conta/pedidos" className="border px-6 py-2.5 rounded-md text-sm font-medium hover:bg-secondary">Meus pedidos</Link>
      </div>
    </div>
  </Layout>
);

export default OrderConfirmation;

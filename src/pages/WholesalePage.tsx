import Layout from "@/components/layout/Layout";

const WholesalePage = () => (
  <Layout>
    <div className="container py-12 max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">Atacado — Casa da Arte</h1>
      <div className="prose prose-sm max-w-none mb-8">
        <p>A Casa da Arte oferece condições especiais para compras em grande quantidade. Nosso programa de atacado é ideal para escolas, ateliês, lojistas e revendedores.</p>
        <h2 className="text-lg font-bold mt-6 mb-2">Condições</h2>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li>Pedido mínimo de R$ 500,00</li>
          <li>Descontos progressivos por volume</li>
          <li>Pagamento via boleto ou transferência</li>
          <li>Frete negociável</li>
          <li>Atendimento dedicado</li>
        </ul>
      </div>
      <h2 className="text-lg font-bold mb-4">Solicitar orçamento</h2>
      <form className="space-y-4 max-w-md">
        <div><label className="text-sm font-medium block mb-1">Nome / Empresa</label>
          <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
        <div><label className="text-sm font-medium block mb-1">E-mail</label>
          <input type="email" className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
        <div><label className="text-sm font-medium block mb-1">Telefone</label>
          <input className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring" /></div>
        <div><label className="text-sm font-medium block mb-1">Mensagem / Produtos de interesse</label>
          <textarea rows={4} className="w-full border rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-ring resize-none" /></div>
        <button type="button" className="bg-primary text-primary-foreground px-8 py-2.5 rounded-md text-sm font-medium hover:opacity-90">
          Enviar solicitação
        </button>
      </form>
    </div>
  </Layout>
);

export default WholesalePage;

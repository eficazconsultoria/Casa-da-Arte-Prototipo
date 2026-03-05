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
    </div>
  </Layout>
);

export default WholesalePage;

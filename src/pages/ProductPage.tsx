import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { getProductBySlug, getProductsByCategory, Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import PaintPDP from "@/components/PaintPDP";
import Layout from "@/components/layout/Layout";
import { Minus, Plus, ShoppingCart, Zap, Star } from "lucide-react";

const ProductPage = () => {
  const { slug } = useParams();
  const product = getProductBySlug(slug || "");

  if (!product) {
    return <Layout><div className="container py-20 text-center"><h1 className="text-2xl font-bold">Produto não encontrado</h1></div></Layout>;
  }

  if (product.temVariacoesCor && product.variacoesCores) {
    return <Layout><PaintPDP product={product} /></Layout>;
  }

  if (product.temNumeracao && product.variacoes) {
    return <Layout><BrushPDP product={product} /></Layout>;
  }

  return <Layout><StandardPDP product={product} /></Layout>;
};

const StandardPDP = ({ product }: { product: Product }) => {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("descricao");
  const price = product.precoPromocional ?? product.preco;
  const similar = getProductsByCategory(product.categoria).filter(p => p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addItem({ productId: product.id, nome: product.nome, preco: price, quantidade: qty, imagem: product.imagens[0] });
  };

  return (
    <div className="container py-4">
      <Breadcrumbs items={[
        { label: product.categoria, href: `/categoria/${product.categoria}` },
        { label: product.nome },
      ]} />

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Gallery */}
        <div className="bg-secondary rounded-md aspect-square flex items-center justify-center">
          <img src={product.imagens[0]} alt={product.nome} className="w-full h-full object-contain p-8" />
        </div>

        {/* Info */}
        <div>
          <p className="text-sm text-muted-foreground mb-1">{product.marca}</p>
          <h1 className="text-2xl font-bold mb-1">{product.nome}</h1>
          <p className="text-xs text-muted-foreground mb-4">SKU: {product.sku}</p>

          {product.tags.includes("lançamento") && (
            <span className="inline-block bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded mb-3">Lançamento Exclusivo</span>
          )}
          {product.desconto && (
            <span className="inline-block bg-sale text-sale-foreground text-xs font-bold px-2 py-0.5 rounded mb-3 ml-2">{product.desconto}% OFF</span>
          )}

          <div className="mb-4">
            {product.precoPromocional ? (
              <>
                <p className="text-sm line-through text-price-old">R$ {product.preco.toFixed(2)}</p>
                <p className="text-3xl font-bold text-price-promo">R$ {product.precoPromocional.toFixed(2)}</p>
              </>
            ) : (
              <p className="text-3xl font-bold text-price-current">R$ {product.preco.toFixed(2)}</p>
            )}
            <p className="text-sm text-muted-foreground mt-1">
              até {product.parcelas}x de R$ {(price / product.parcelas).toFixed(2)} sem juros
            </p>
            <p className="text-sm text-whatsapp font-medium mt-1">5% de desconto no Pix/Boleto: R$ {(price * 0.95).toFixed(2)}</p>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-medium">Quantidade:</span>
            <div className="flex items-center border rounded-md">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-secondary" aria-label="Diminuir">
                <Minus className="h-4 w-4" />
              </button>
              <span className="px-4 py-2 text-sm font-medium min-w-[3rem] text-center">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-3 py-2 hover:bg-secondary" aria-label="Aumentar">
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex gap-3 mb-6">
            <button onClick={handleAdd}
              className="flex-1 flex items-center justify-center gap-2 border-2 border-cta-buy text-cta-buy py-3 rounded-md font-semibold text-sm hover:bg-secondary transition-colors">
              <ShoppingCart className="h-4 w-4" /> Adicionar
            </button>
            <Link to="/carrinho" onClick={handleAdd}
              className="flex-1 flex items-center justify-center gap-2 bg-cta-buy text-cta-buy-foreground py-3 rounded-md font-semibold text-sm hover:opacity-90 transition-opacity">
              <Zap className="h-4 w-4" /> Comprar agora
            </Link>
          </div>

          {/* Shipping */}
          <div className="border rounded-md p-4">
            <p className="text-sm font-medium mb-2">Calcular frete</p>
            <div className="flex gap-2">
              <input type="text" placeholder="CEP" maxLength={9} className="flex-1 border rounded px-3 py-2 text-sm bg-background outline-none" />
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded text-sm font-medium">Calcular</button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b mb-6">
        <div className="flex gap-0">
          {[
            { key: "descricao", label: "Descrição" },
            { key: "detalhes", label: "Detalhes" },
            { key: "como-usar", label: "Como usar" },
            { key: "avaliacoes", label: "Avaliações" },
          ].map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.key ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mb-12 max-w-3xl">
        {activeTab === "descricao" && <p className="text-sm leading-relaxed">{product.descricao}</p>}
        {activeTab === "detalhes" && product.especificacoes && (
          <table className="w-full text-sm">
            <tbody>
              {Object.entries(product.especificacoes).map(([k, v]) => (
                <tr key={k} className="border-b"><td className="py-2 font-medium w-1/3">{k}</td><td className="py-2">{v}</td></tr>
              ))}
            </tbody>
          </table>
        )}
        {activeTab === "como-usar" && <p className="text-sm leading-relaxed">Aplicar sobre superfície limpa e seca. Aguardar secagem entre demãos. Consulte as instruções do fabricante.</p>}
        {activeTab === "avaliacoes" && (
          <div className="space-y-4">
            {[5, 4, 5].map((stars, i) => (
              <div key={i} className="border rounded-md p-4">
                <div className="flex items-center gap-1 mb-1">
                  {Array.from({ length: stars }).map((_, j) => <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-sm font-medium">Produto excelente!</p>
                <p className="text-xs text-muted-foreground">Cliente verificado — {['10/01/2026', '25/12/2025', '15/11/2025'][i]}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Similar */}
      {similar.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">Produtos Similares</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {similar.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
};

const BrushPDP = ({ product }: { product: Product }) => {
  const { addItem } = useCart();
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const updateQty = (numero: number, delta: number) => {
    setQuantities(prev => {
      const current = prev[numero] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [numero]: next };
    });
  };

  const totalSelected = Object.values(quantities).reduce((s, q) => s + q, 0);
  const minPrice = product.variacoes ? Math.min(...product.variacoes.filter(v => v.estoque > 0).map(v => v.preco)) : product.preco;

  const handleAddAll = () => {
    if (!product.variacoes) return;
    product.variacoes.forEach(v => {
      const qty = quantities[v.numero] || 0;
      if (qty > 0) {
        addItem({
          productId: product.id,
          nome: `${product.nome} - Nº ${v.numero}`,
          preco: v.preco,
          quantidade: qty,
          imagem: product.imagens[0],
          variacao: v.numero,
        });
      }
    });
  };

  return (
    <div className="container py-4">
      <Breadcrumbs items={[
        { label: "Pincéis", href: "/categoria/pinceis" },
        { label: product.nome },
      ]} />

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {/* Image */}
        <div className="bg-secondary rounded-md aspect-square flex items-center justify-center">
          <img src={product.imagens[0]} alt={product.nome} className="w-full h-full object-contain p-8" />
        </div>

        {/* Variation table */}
        <div className="md:col-span-1">
          <h2 className="font-bold text-lg mb-4">Escolha o número do seu pincel e a quantidade</h2>
          <div className="border rounded-md overflow-hidden">
            <div className="grid grid-cols-3 bg-secondary px-3 py-2 text-xs font-semibold">
              <span>Nº</span><span>Preço</span><span className="text-right">Qtd</span>
            </div>
            <div className="max-h-[400px] overflow-y-auto">
              {product.variacoes?.map(v => (
                <div key={v.numero} className={`grid grid-cols-3 items-center px-3 py-2 border-t text-sm ${v.estoque === 0 ? "opacity-50" : ""}`}>
                  <span className="font-medium">Nº {v.numero}</span>
                  <span>{v.estoque > 0 ? `R$ ${v.preco.toFixed(2)}` : ""}</span>
                  <div className="flex items-center justify-end">
                    {v.estoque > 0 ? (
                      <div className="flex items-center border rounded">
                        <button onClick={() => updateQty(v.numero, -1)} className="px-2 py-1 hover:bg-secondary" aria-label="Diminuir">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-xs min-w-[1.5rem] text-center">{quantities[v.numero] || 0}</span>
                        <button onClick={() => updateQty(v.numero, 1)} className="px-2 py-1 hover:bg-secondary" aria-label="Aumentar">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-sale font-medium">Indisponível</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="border rounded-md p-5 h-fit sticky top-32">
          <h3 className="font-bold text-lg mb-1">{product.nome}</h3>
          <p className="text-xs text-muted-foreground mb-1">Ref: {product.sku}</p>
          <p className="text-sm mb-3">{product.marca}</p>

          <div className="border-t pt-3 mb-3">
            <p className="text-sm">Itens selecionados: <strong>{totalSelected}</strong></p>
            <p className="text-2xl font-bold text-price-current mt-1">A partir de: R$ {minPrice.toFixed(2)}</p>
            <p className="text-sm text-whatsapp font-medium mt-1">5% de desconto no pix e boleto!</p>
          </div>

          <button onClick={handleAddAll} disabled={totalSelected === 0}
            className="w-full bg-cta-buy text-cta-buy-foreground py-3 rounded-md font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-40 flex items-center justify-center gap-2">
            <ShoppingCart className="h-4 w-4" /> Adicionar ao carrinho
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;

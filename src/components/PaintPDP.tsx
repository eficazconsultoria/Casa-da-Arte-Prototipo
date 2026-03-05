import { useState } from "react";
import { Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { getProductsByCategory } from "@/data/products";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import { Minus, Plus, ShoppingCart } from "lucide-react";

const PaintPDP = ({ product }: { product: Product }) => {
  const { addItem } = useCart();
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const updateQty = (code: string, delta: number, maxStock: number) => {
    setQuantities(prev => {
      const current = prev[code] || 0;
      const next = Math.max(0, Math.min(maxStock, current + delta));
      return { ...prev, [code]: next };
    });
  };

  const totalUnits = Object.values(quantities).reduce((s, q) => s + q, 0);
  const totalPrice = (product.variacoesCores || []).reduce((s, v) => {
    const qty = quantities[v.corCodigo] || 0;
    return s + qty * v.preco;
  }, 0);

  const handleAddAll = () => {
    if (!product.variacoesCores) return;
    product.variacoesCores.forEach(v => {
      const qty = quantities[v.corCodigo] || 0;
      if (qty > 0) {
        addItem({
          productId: product.id,
          nome: `${product.nome} - ${v.corNome}`,
          preco: v.preco,
          quantidade: qty,
          imagem: v.imagem,
          variacao: parseInt(v.corCodigo) || 0,
        });
      }
    });
  };

  const similar = getProductsByCategory(product.categoria)
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container py-4">
      <Breadcrumbs
        items={[
          { label: "Tintas", href: "/categoria/tintas" },
          { label: product.nome },
        ]}
      />

      {/* Top block: 3 columns on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Left: product image */}
        <div className="bg-secondary rounded-md aspect-square flex items-center justify-center">
          <img
            src={product.imagens[0]}
            alt={product.nome}
            className="w-full h-full object-contain p-8"
          />
        </div>

        {/* Center: product info */}
        <div className="flex flex-col justify-center">
          <p className="text-sm text-muted-foreground mb-1">{product.marca}</p>
          <h1 className="text-xl md:text-2xl font-bold mb-2">{product.nome}</h1>
          <p className="text-xs text-muted-foreground">Ref: {product.sku}</p>
        </div>

        {/* Right: dynamic summary */}
        <div className="border rounded-md p-5 h-fit sticky top-32">
          <h3 className="font-bold text-base mb-3">Cores selecionadas:</h3>
          <p className="text-sm mb-1">
            <strong>{totalUnits}</strong> unidade{totalUnits !== 1 ? "s" : ""}
          </p>
          <p className="text-2xl font-bold text-price-current mt-1">
            Valor: R$ {totalPrice.toFixed(2)}
          </p>
          <p className="text-sm text-whatsapp font-medium mt-2">
            5% de desconto no pix e boleto!
          </p>
          <button
            onClick={handleAddAll}
            disabled={totalUnits === 0}
            className="w-full mt-4 py-3 rounded-md font-semibold text-sm text-white hover:opacity-90 transition-opacity disabled:opacity-40 flex items-center justify-center gap-2"
            style={{ backgroundColor: "#008A00" }}
          >
            <ShoppingCart className="h-4 w-4" /> Adicionar ao carrinho
          </button>
        </div>
      </div>

      {/* Color grid */}
      <h2 className="text-lg font-bold mb-4">Selecione as cores e quantidades</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-12">
        {product.variacoesCores?.map(v => {
          const outOfStock = v.estoque === 0;
          const qty = quantities[v.corCodigo] || 0;

          return (
            <div
              key={v.corCodigo}
              className={`border rounded-md p-3 flex flex-col items-center text-center ${
                outOfStock ? "opacity-50" : ""
              } ${qty > 0 ? "border-primary ring-1 ring-primary" : ""}`}
            >
              <img
                src={v.imagem}
                alt={v.corNome}
                className="w-20 h-20 object-contain mb-2"
              />
              <p className="text-xs font-semibold leading-tight mb-1">
                {v.corNome} - {v.corCodigo}
              </p>
              {outOfStock ? (
                <span className="text-xs text-destructive font-medium mt-auto">
                  Indisponível
                </span>
              ) : (
                <>
                  <p className="text-sm font-bold text-price-current mb-2">
                    R$ {v.preco.toFixed(2)}
                  </p>
                  <div className="flex items-center border rounded mt-auto">
                    <button
                      onClick={() => updateQty(v.corCodigo, -1, v.estoque)}
                      className="px-2 py-1 hover:bg-secondary"
                      aria-label={`Diminuir ${v.corNome}`}
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="px-3 text-xs min-w-[2rem] text-center font-medium">
                      {qty}
                    </span>
                    <button
                      onClick={() => updateQty(v.corCodigo, 1, v.estoque)}
                      className="px-2 py-1 hover:bg-secondary"
                      aria-label={`Aumentar ${v.corNome}`}
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Similar products */}
      {similar.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">Produtos Similares</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {similar.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default PaintPDP;

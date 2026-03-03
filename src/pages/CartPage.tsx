import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, Tag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import Layout from "@/components/layout/Layout";

const CartPage = () => {
  const { items, updateQuantity, removeItem, totalPrice, coupon, setCoupon, couponDiscount, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Seu carrinho está vazio</h1>
          <Link to="/" className="text-sm underline">Continuar comprando</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-6">
        <h1 className="text-2xl font-bold mb-6">Carrinho ({totalItems} {totalItems === 1 ? "item" : "itens"})</h1>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {items.map((item, i) => (
              <div key={`${item.productId}-${item.variacao}-${i}`} className="flex gap-4 border rounded-md p-4">
                <div className="w-20 h-20 bg-secondary rounded flex-shrink-0 flex items-center justify-center">
                  <img src={item.imagem} alt={item.nome} className="w-full h-full object-contain p-2" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium truncate">{item.nome}</h3>
                  <p className="text-lg font-bold mt-1">R$ {item.preco.toFixed(2)}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center border rounded">
                      <button onClick={() => updateQuantity(item.productId, item.quantidade - 1, item.variacao)} className="px-2 py-1 hover:bg-secondary"><Minus className="h-3 w-3" /></button>
                      <span className="px-3 text-sm">{item.quantidade}</span>
                      <button onClick={() => updateQuantity(item.productId, item.quantidade + 1, item.variacao)} className="px-2 py-1 hover:bg-secondary"><Plus className="h-3 w-3" /></button>
                    </div>
                    <button onClick={() => removeItem(item.productId, item.variacao)} className="text-muted-foreground hover:text-sale" aria-label="Remover">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm font-bold whitespace-nowrap">R$ {(item.preco * item.quantidade).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="border rounded-md p-5 h-fit sticky top-32">
            <h2 className="font-bold mb-4">Resumo</h2>
            <div className="flex items-center gap-2 mb-4">
              <Tag className="h-4 w-4 text-muted-foreground" />
              <input type="text" placeholder="Cupom de desconto" value={coupon} onChange={e => setCoupon(e.target.value)}
                className="flex-1 border rounded px-3 py-1.5 text-sm bg-background outline-none" />
            </div>
            {couponDiscount > 0 && <p className="text-sm text-whatsapp mb-2">Cupom ARTE10 aplicado! -R$ {couponDiscount.toFixed(2)}</p>}
            <div className="space-y-2 text-sm border-t pt-3">
              <div className="flex justify-between"><span>Subtotal</span><span>R$ {totalPrice.toFixed(2)}</span></div>
              {couponDiscount > 0 && <div className="flex justify-between text-whatsapp"><span>Desconto</span><span>-R$ {couponDiscount.toFixed(2)}</span></div>}
              <div className="flex justify-between"><span>Frete</span><span className="text-muted-foreground">Calcular no checkout</span></div>
              <div className="flex justify-between font-bold text-lg border-t pt-2">
                <span>Total</span><span>R$ {(totalPrice - couponDiscount).toFixed(2)}</span>
              </div>
            </div>
            <Link to="/checkout" className="block w-full bg-primary text-primary-foreground text-center py-3 rounded-md font-semibold text-sm mt-4 hover:opacity-90 transition-opacity">
              Finalizar compra
            </Link>
            <Link to="/" className="block text-center text-sm text-muted-foreground mt-3 hover:underline">Continuar comprando</Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CartPage;

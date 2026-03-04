import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";

const ProductCard = ({ product }: { product: Product }) => {
  const [wishlisted, setWishlisted] = useState(false);
  const { addItem } = useCart();
  const price = product.precoPromocional ?? product.preco;
  const parcela = product.parcelas > 1 ? (price / product.parcelas).toFixed(2) : null;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      productId: product.id,
      nome: product.nome,
      preco: price,
      quantidade: 1,
      imagem: product.imagens[0],
    });
  };

  return (
    <Link to={`/produto/${product.slug}`} className="group block bg-card border rounded-md overflow-hidden hover:shadow-md transition-shadow relative">
      {product.desconto && (
        <span className="absolute top-2 left-2 bg-sale text-sale-foreground text-xs font-bold px-2 py-0.5 rounded z-10">
          {product.desconto}% OFF
        </span>
      )}
      <button
        onClick={(e) => { e.preventDefault(); setWishlisted(!wishlisted); }}
        className="absolute top-2 right-2 p-1.5 rounded-full bg-background/80 hover:bg-background z-10 transition-colors"
        aria-label={wishlisted ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      >
        <Heart className={`h-4 w-4 ${wishlisted ? "fill-sale text-sale" : "text-muted-foreground"}`} />
      </button>

      <div className="aspect-square bg-secondary flex items-center justify-center overflow-hidden">
        <img src={product.imagens[0]} alt={product.nome} className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform" loading="lazy" />
      </div>

      <div className="p-3">
        <p className="text-xs text-muted-foreground mb-1">{product.marca}</p>
        <h3 className="text-sm font-medium line-clamp-2 min-h-[2.5rem]">{product.nome}</h3>
        <div className="mt-2">
          {product.precoPromocional ? (
            <>
              <p className="text-xs line-through text-price-old">R$ {product.preco.toFixed(2)}</p>
              <p className="text-lg font-bold text-price-promo">R$ {product.precoPromocional.toFixed(2)}</p>
            </>
          ) : (
            <p className="text-lg font-bold text-price-current">R$ {product.preco.toFixed(2)}</p>
          )}
          {parcela && <p className="text-xs text-muted-foreground">até {product.parcelas}x de R$ {parcela}</p>}
        </div>

        <button
          onClick={handleAdd}
          className="mt-3 w-full flex items-center justify-center gap-1.5 bg-cta-buy text-cta-buy-foreground text-sm font-medium py-2 rounded-md hover:opacity-90 transition-opacity"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          Adicionar
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;

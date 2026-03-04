import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { heroBanners } from "@/data/banners";
import { products, getProductsByTag } from "@/data/products";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import Layout from "@/components/layout/Layout";
import { BannerBlock1, BannerBlock2, BannerBlock3, BannerBlock4, BannerBlock5 } from "@/components/PromoBanners";

const HeroBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent(p => (p + 1) % heroBanners.length), 5000);
    return () => clearInterval(t);
  }, []);

  const banner = heroBanners[current];
  return (
    <section className="relative overflow-hidden">
      <div className={`bg-gradient-to-r ${banner.bgColor} text-primary-foreground py-16 md:py-24 transition-all duration-500`}>
        <div className="container text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-3">{banner.title}</h2>
          <p className="text-sm md:text-lg opacity-90 mb-6 max-w-lg mx-auto">{banner.subtitle}</p>
          <Link to={banner.ctaLink} className="inline-block bg-background text-foreground px-6 py-2.5 rounded-md font-semibold text-sm hover:opacity-90 transition-opacity">
            {banner.cta}
          </Link>
        </div>
      </div>
      <div className="absolute inset-y-0 left-2 flex items-center">
        <button onClick={() => setCurrent(p => (p - 1 + heroBanners.length) % heroBanners.length)}
          className="bg-background/30 hover:bg-background/50 p-2 rounded-full" aria-label="Banner anterior">
          <ChevronLeft className="h-5 w-5 text-primary-foreground" />
        </button>
      </div>
      <div className="absolute inset-y-0 right-2 flex items-center">
        <button onClick={() => setCurrent(p => (p + 1) % heroBanners.length)}
          className="bg-background/30 hover:bg-background/50 p-2 rounded-full" aria-label="Próximo banner">
          <ChevronRight className="h-5 w-5 text-primary-foreground" />
        </button>
      </div>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {heroBanners.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)}
            className={`h-2 w-2 rounded-full transition-colors ${i === current ? "bg-background" : "bg-background/40"}`}
            aria-label={`Banner ${i + 1}`} />
        ))}
      </div>
    </section>
  );
};

const ProductCarousel = ({ title, prods }: { title: string; prods: typeof products }) => {
  const [offset, setOffset] = useState(0);
  const visible = 4;
  const maxOffset = Math.max(0, prods.length - visible);
  return (
    <section className="py-10">
      <div className="container">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">{title}</h2>
          <div className="flex gap-1">
            <button onClick={() => setOffset(p => Math.max(0, p - 1))} disabled={offset === 0}
              className="p-1.5 border rounded-md hover:bg-secondary disabled:opacity-30" aria-label="Anterior">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={() => setOffset(p => Math.min(maxOffset, p + 1))} disabled={offset >= maxOffset}
              className="p-1.5 border rounded-md hover:bg-secondary disabled:opacity-30" aria-label="Próximo">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {prods.slice(offset, offset + visible).map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Index = () => {
  const lancamentos = getProductsByTag("lançamento").slice(0, 8);
  const ofertas = getProductsByTag("oferta").slice(0, 8);
  const maisVendidos = getProductsByTag("mais vendido").slice(0, 8);
  const mainCategories = categories.filter(c => !["c1", "c9", "c10", "c11"].includes(c.id));

  return (
    <Layout>
      <HeroBanner />

      <ProductCarousel title="🆕 Lançamentos" prods={lancamentos} />

      <BannerBlock1 />

      {/* Brands */}
      <section className="py-8 bg-secondary">
        <div className="container">
          <h2 className="text-xl font-bold mb-6 text-center">Marcas em Destaque</h2>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            {brands.slice(0, 10).map(b => (
              <Link key={b.id} to={`/marcas/${b.slug}`}
                className="bg-background px-5 py-3 rounded-md border text-sm font-medium hover:shadow-md transition-shadow">
                {b.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BannerBlock2 />

      {/* Categories */}
      <section className="py-10">
        <div className="container">
          <h2 className="text-xl font-bold mb-6">Navegue por Categorias</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {mainCategories.map(cat => (
              <Link key={cat.id} to={`/categoria/${cat.slug}`}
                className="bg-secondary rounded-md p-6 text-center hover:shadow-md transition-shadow group">
                <div className="w-16 h-16 bg-background rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-2xl">🎨</span>
                </div>
                <p className="font-medium text-sm group-hover:text-foreground">{cat.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BannerBlock3 />

      <ProductCarousel title="🔥 Ofertas Imperdíveis" prods={ofertas} />

      <BannerBlock4 />

      <ProductCarousel title="⭐ Mais Vendidos" prods={maisVendidos} />

      <BannerBlock5 />

      <Newsletter />
    </Layout>
  );
};

export default Index;

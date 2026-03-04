const bannerStyle = "bg-secondary rounded-md overflow-hidden flex items-center justify-center text-center p-8 hover:shadow-md transition-shadow cursor-pointer";

/** Block 1 — 2 banners side by side */
export const BannerBlock1 = () => (
  <section className="py-4">
    <div className="container grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className={`${bannerStyle} min-h-[180px] bg-gradient-to-r from-secondary to-muted`}>
        <div>
          <p className="text-lg font-bold mb-1">Materiais para Decoupage</p>
          <p className="text-sm text-muted-foreground">Papéis, colas e acessórios com os melhores preços</p>
        </div>
      </div>
      <div className={`${bannerStyle} min-h-[180px] bg-gradient-to-r from-muted to-secondary`}>
        <div>
          <p className="text-lg font-bold mb-1">Cavaletes Profissionais</p>
          <p className="text-sm text-muted-foreground">Para estúdio e campo — confira as novidades</p>
        </div>
      </div>
    </div>
  </section>
);

/** Block 2 — 1 full-width banner */
export const BannerBlock2 = () => (
  <section className="py-4">
    <div className="container">
      <div className={`${bannerStyle} min-h-[160px] bg-gradient-to-r from-primary to-sale text-primary-foreground`}>
        <div>
          <p className="text-2xl font-bold mb-1">Semana do Artista — Até 40% OFF</p>
          <p className="text-sm opacity-90">Promoção válida por tempo limitado. Aproveite!</p>
        </div>
      </div>
    </div>
  </section>
);

/** Block 3 — Mosaic: 1 top + 2 bottom */
export const BannerBlock3 = () => (
  <section className="py-4">
    <div className="container space-y-4">
      <div className={`${bannerStyle} min-h-[160px] bg-gradient-to-r from-secondary to-muted`}>
        <div>
          <p className="text-xl font-bold mb-1">Tintas Acrílicas e a Óleo</p>
          <p className="text-sm text-muted-foreground">Qualidade profissional para sua arte</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className={`${bannerStyle} min-h-[150px] bg-gradient-to-r from-muted to-secondary`}>
          <div>
            <p className="text-lg font-bold mb-1">Scrapbook</p>
            <p className="text-sm text-muted-foreground">Papéis decorados, furadores e mais</p>
          </div>
        </div>
        <div className={`${bannerStyle} min-h-[150px] bg-gradient-to-r from-secondary to-muted`}>
          <div>
            <p className="text-lg font-bold mb-1">Desenho & Grafite</p>
            <p className="text-sm text-muted-foreground">Lápis, carvão e acessórios profissionais</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/** Block 4 — Mosaic: large left + 2 stacked right */
export const BannerBlock4 = () => (
  <section className="py-4">
    <div className="container grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className={`${bannerStyle} min-h-[320px] sm:row-span-2 bg-gradient-to-br from-primary to-sale text-primary-foreground`}>
        <div>
          <p className="text-2xl font-bold mb-2">Pincéis Condor</p>
          <p className="text-sm opacity-90">Linha completa com preço de atacado</p>
        </div>
      </div>
      <div className={`${bannerStyle} min-h-[150px] bg-gradient-to-r from-muted to-secondary`}>
        <div>
          <p className="text-lg font-bold mb-1">Madeira MDF & Kits</p>
          <p className="text-sm text-muted-foreground">Peças para pintura e artesanato</p>
        </div>
      </div>
      <div className={`${bannerStyle} min-h-[150px] bg-gradient-to-r from-secondary to-muted`}>
        <div>
          <p className="text-lg font-bold mb-1">Frete Grátis acima de R$ 299</p>
          <p className="text-sm text-muted-foreground">Para todo o Brasil — confira as condições</p>
        </div>
      </div>
    </div>
  </section>
);

/** Block 5 — Full-width banner before newsletter */
export const BannerBlock5 = () => (
  <section className="py-4">
    <div className="container">
      <div className={`${bannerStyle} min-h-[140px] bg-gradient-to-r from-sale to-primary text-primary-foreground`}>
        <div>
          <p className="text-xl font-bold mb-1">Cadastre-se e ganhe 10% OFF na primeira compra</p>
          <p className="text-sm opacity-90">Ofertas exclusivas direto no seu e-mail</p>
        </div>
      </div>
    </div>
  </section>
);

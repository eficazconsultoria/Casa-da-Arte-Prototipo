export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  ctaLink: string;
  bgColor: string;
  image?: string;
}

export const heroBanners: Banner[] = [
  {
    id: "banner1",
    title: "Tintas Acrílicas com até 30% OFF",
    subtitle: "Aproveite os melhores preços em tintas para suas obras de arte",
    cta: "Ver ofertas",
    ctaLink: "/categoria/tintas",
    bgColor: "from-primary to-gray-800",
  },
  {
    id: "banner2",
    title: "Lançamentos em Pincéis Profissionais",
    subtitle: "Novidades que vão transformar sua arte — qualidade premium",
    cta: "Conferir lançamentos",
    ctaLink: "/categoria/pinceis",
    bgColor: "from-gray-900 to-primary",
  },
  {
    id: "banner3",
    title: "Outlet — Até 50% de Desconto",
    subtitle: "Produtos selecionados com preços imperdíveis. Corra antes que acabe!",
    cta: "Ir para o Outlet",
    ctaLink: "/outlet",
    bgColor: "from-sale to-red-800",
  },
];

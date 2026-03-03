export interface Category {
  id: string;
  name: string;
  slug: string;
  subcategories?: { id: string; name: string; slug: string }[];
}

export const categories: Category[] = [
  {
    id: "c1", name: "Toda Loja", slug: "toda-loja",
    subcategories: [
      { id: "c1-1", name: "Novidades", slug: "novidades" },
      { id: "c1-2", name: "Mais Vendidos", slug: "mais-vendidos" },
    ]
  },
  {
    id: "c2", name: "Decoupage", slug: "decoupage",
    subcategories: [
      { id: "c2-1", name: "Papéis para Decoupage", slug: "papeis-decoupage" },
      { id: "c2-2", name: "Colas e Vernizes", slug: "colas-vernizes" },
      { id: "c2-3", name: "Bases e MDF", slug: "bases-mdf" },
    ]
  },
  {
    id: "c3", name: "Desenho", slug: "desenho",
    subcategories: [
      { id: "c3-1", name: "Lápis", slug: "lapis" },
      { id: "c3-2", name: "Papéis para Desenho", slug: "papeis-desenho" },
      { id: "c3-3", name: "Marcadores", slug: "marcadores" },
      { id: "c3-4", name: "Borrachas e Apontadores", slug: "borrachas-apontadores" },
    ]
  },
  {
    id: "c4", name: "Madeira", slug: "madeira",
    subcategories: [
      { id: "c4-1", name: "Peças em MDF", slug: "pecas-mdf" },
      { id: "c4-2", name: "Caixas", slug: "caixas" },
      { id: "c4-3", name: "Bandejas", slug: "bandejas" },
    ]
  },
  {
    id: "c5", name: "Pincéis", slug: "pinceis",
    subcategories: [
      { id: "c5-1", name: "Pincéis Chatos", slug: "pinceis-chatos" },
      { id: "c5-2", name: "Pincéis Redondos", slug: "pinceis-redondos" },
      { id: "c5-3", name: "Pincéis Especiais", slug: "pinceis-especiais" },
      { id: "c5-4", name: "Conjuntos", slug: "conjuntos-pinceis" },
    ]
  },
  {
    id: "c6", name: "Scrapbook", slug: "scrapbook",
    subcategories: [
      { id: "c6-1", name: "Papéis Scrapbook", slug: "papeis-scrapbook" },
      { id: "c6-2", name: "Adesivos", slug: "adesivos" },
      { id: "c6-3", name: "Furadores", slug: "furadores" },
    ]
  },
  {
    id: "c7", name: "Cavaletes", slug: "cavaletes",
    subcategories: [
      { id: "c7-1", name: "Cavaletes de Mesa", slug: "cavaletes-mesa" },
      { id: "c7-2", name: "Cavaletes de Chão", slug: "cavaletes-chao" },
    ]
  },
  {
    id: "c8", name: "Tintas", slug: "tintas",
    subcategories: [
      { id: "c8-1", name: "Tinta Acrílica", slug: "tinta-acrilica" },
      { id: "c8-2", name: "Tinta a Óleo", slug: "tinta-oleo" },
      { id: "c8-3", name: "Aquarela", slug: "aquarela" },
      { id: "c8-4", name: "Tinta para Tecido", slug: "tinta-tecido" },
    ]
  },
  { id: "c9", name: "Atacado", slug: "atacado" },
  { id: "c10", name: "Marcas", slug: "marcas" },
  { id: "c11", name: "Outlet", slug: "outlet" },
];

export const getCategoryBySlug = (slug: string) => categories.find(c => c.slug === slug);

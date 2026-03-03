export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo?: string;
}

export const brands: Brand[] = [
  { id: "b1", name: "Acrilex", slug: "acrilex" },
  { id: "b2", name: "Lamy", slug: "lamy" },
  { id: "b3", name: "Corfix", slug: "corfix" },
  { id: "b4", name: "Condor", slug: "condor" },
  { id: "b5", name: "Canson", slug: "canson" },
  { id: "b6", name: "Faber-Castell", slug: "faber-castell" },
  { id: "b7", name: "Pentel", slug: "pentel" },
  { id: "b8", name: "Winsor & Newton", slug: "winsor-newton" },
  { id: "b9", name: "Staedtler", slug: "staedtler" },
  { id: "b10", name: "Koh-I-Noor", slug: "koh-i-noor" },
  { id: "b11", name: "Daler Rowney", slug: "daler-rowney" },
  { id: "b12", name: "Toke e Crie", slug: "toke-e-crie" },
  { id: "b13", name: "Litoarte", slug: "litoarte" },
  { id: "b14", name: "Sinoart", slug: "sinoart" },
  { id: "b15", name: "Keramik", slug: "keramik" },
  { id: "b16", name: "Trident", slug: "trident" },
  { id: "b17", name: "Caran d'Ache", slug: "caran-dache" },
  { id: "b18", name: "Lefranc Bourgeois", slug: "lefranc-bourgeois" },
  { id: "b19", name: "Artesanato Brasil", slug: "artesanato-brasil" },
  { id: "b20", name: "Pébéo", slug: "pebeo" },
];

export const getBrandBySlug = (slug: string) => brands.find(b => b.slug === slug);
export const getBrandById = (id: string) => brands.find(b => b.id === id);

export interface ProductVariation {
  numero: number;
  preco: number;
  estoque: number;
}

export interface Product {
  id: string;
  nome: string;
  slug: string;
  categoria: string;
  subcategoria?: string;
  marca: string;
  marcaId: string;
  preco: number;
  precoPromocional?: number;
  desconto?: number;
  parcelas: number;
  estoque: number;
  imagens: string[];
  descricao: string;
  especificacoes?: Record<string, string>;
  tags: string[];
  sku: string;
  tipoProduto?: "pincel";
  temNumeracao?: boolean;
  variacoes?: ProductVariation[];
}

const placeholderImg = "/placeholder.svg";

function generateProducts(): Product[] {
  const products: Product[] = [];
  let id = 1;

  const img = () => placeholderImg;

  // Tintas (15 products)
  const tintaNames = [
    "Tinta Acrílica Fosca 37ml", "Tinta Acrílica Brilhante 60ml", "Tinta a Óleo 20ml",
    "Aquarela em Pastilha 12 cores", "Tinta para Tecido 37ml", "Tinta Acrílica 250ml",
    "Aquarela Líquida 30ml", "Tinta Spray 400ml", "Tinta Acrílica Metalizada 37ml",
    "Tinta para Cerâmica 37ml", "Tinta Vitral 37ml", "Tinta Dimensional 35ml",
    "Tinta PVA 100ml", "Tinta Guache 15ml", "Tinta Nanquim 20ml"
  ];
  const tintaSubs = ["tinta-acrilica", "tinta-acrilica", "tinta-oleo", "aquarela", "tinta-tecido",
    "tinta-acrilica", "aquarela", "tinta-acrilica", "tinta-acrilica", "tinta-tecido",
    "tinta-acrilica", "tinta-acrilica", "tinta-acrilica", "aquarela", "tinta-acrilica"];
  tintaNames.forEach((nome, i) => {
    const preco = +(Math.random() * 40 + 5).toFixed(2);
    const hasDiscount = i % 3 === 0;
    const desc = hasDiscount ? Math.floor(Math.random() * 25 + 5) : 0;
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: "tintas", subcategoria: tintaSubs[i], marca: i < 5 ? "Acrilex" : i < 10 ? "Corfix" : "Winsor & Newton",
      marcaId: i < 5 ? "b1" : i < 10 ? "b3" : "b8",
      preco, precoPromocional: hasDiscount ? +(preco * (1 - desc / 100)).toFixed(2) : undefined,
      desconto: hasDiscount ? desc : undefined, parcelas: 6, estoque: Math.floor(Math.random() * 50 + 1),
      imagens: [img()], descricao: `${nome} de alta qualidade para trabalhos artísticos profissionais e amadores.`,
      especificacoes: { "Volume": nome.match(/\d+ml/)?.[0] || "N/A", "Acabamento": i % 2 === 0 ? "Fosco" : "Brilhante" },
      tags: hasDiscount ? ["oferta"] : i < 3 ? ["lançamento"] : ["mais vendido"], sku: `TIN-${String(id).padStart(4, "0")}`,
    });
  });

  // Pincéis (15 products - com variações)
  const pincelNames = [
    "Pincel Chato Série 815", "Pincel Redondo Série 480", "Pincel Leque Série 672",
    "Pincel Chanfrado Série 345", "Pincel Filete Série 250", "Pincel Angular Série 118",
    "Pincel Lingua de Gato 456", "Pincel Espátula Série 900", "Pincel Detalhamento Série 100",
    "Pincel Duplo Série 220", "Kit Pincéis 6 peças", "Pincel para Aquarela Série 770",
    "Pincel Oval Série 550", "Pincel Modelar Série 330", "Pincel Extra Longo Série 88"
  ];
  pincelNames.forEach((nome, i) => {
    const basePrice = +(Math.random() * 20 + 5).toFixed(2);
    const hasDiscount = i % 4 === 0;
    const desc = hasDiscount ? Math.floor(Math.random() * 20 + 5) : 0;
    const variations: ProductVariation[] = i < 10 ? [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map(n => ({
      numero: n, preco: +(basePrice + n * 0.5).toFixed(2), estoque: n === 14 || n === 20 ? 0 : Math.floor(Math.random() * 20 + 1),
    })) : [];
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: "pinceis", subcategoria: i < 5 ? "pinceis-chatos" : i < 10 ? "pinceis-redondos" : "pinceis-especiais",
      marca: i < 5 ? "Condor" : i < 10 ? "Keramik" : "Sinoart",
      marcaId: i < 5 ? "b4" : i < 10 ? "b15" : "b14",
      preco: basePrice, precoPromocional: hasDiscount ? +(basePrice * (1 - desc / 100)).toFixed(2) : undefined,
      desconto: hasDiscount ? desc : undefined, parcelas: 3, estoque: 30,
      imagens: [img()], descricao: `${nome} ideal para pintura artística. Cerdas macias de alta durabilidade.`,
      especificacoes: { "Material": "Nylon", "Cabo": "Madeira laqueada" },
      tags: hasDiscount ? ["oferta"] : i < 3 ? ["lançamento"] : [], sku: `PIN-${String(id).padStart(4, "0")}`,
      tipoProduto: variations.length > 0 ? "pincel" : undefined,
      temNumeracao: variations.length > 0, variacoes: variations.length > 0 ? variations : undefined,
    });
  });

  // Desenho (12 products)
  const desenhoNames = [
    "Lápis Grafite 6B", "Lápis Grafite HB cx 12", "Lápis de Cor 24 cores", "Lápis de Cor Aquarelável 36",
    "Marcador Artístico Ponta Dupla", "Bloco Canson A4 200g", "Bloco Sketch A5", "Borracha Macia Branca",
    "Apontador Metálico", "Carvão Vegetal cx 12", "Esfuminho 6 peças", "Régua Flexível 30cm"
  ];
  desenhoNames.forEach((nome, i) => {
    const preco = +(Math.random() * 80 + 8).toFixed(2);
    const hasDiscount = i % 5 === 0;
    const desc = hasDiscount ? 15 : 0;
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: "desenho", subcategoria: i < 4 ? "lapis" : i < 6 ? "marcadores" : i < 8 ? "papeis-desenho" : "borrachas-apontadores",
      marca: i < 4 ? "Faber-Castell" : i < 8 ? "Canson" : "Staedtler",
      marcaId: i < 4 ? "b6" : i < 8 ? "b5" : "b9",
      preco, precoPromocional: hasDiscount ? +(preco * 0.85).toFixed(2) : undefined,
      desconto: hasDiscount ? desc : undefined, parcelas: 6, estoque: Math.floor(Math.random() * 40 + 5),
      imagens: [img()], descricao: `${nome} — material de qualidade para desenho artístico e técnico.`,
      tags: i < 2 ? ["mais vendido"] : hasDiscount ? ["oferta"] : ["lançamento"], sku: `DES-${String(id).padStart(4, "0")}`,
    });
  });

  // Decoupage (10)
  const decoupageNames = [
    "Papel para Decoupage Flores", "Papel para Decoupage Vintage", "Cola para Decoupage 100ml",
    "Verniz Vitral 37ml", "Base Acrílica para MDF 250ml", "Guardanapo para Decoupage",
    "Tesoura para Decoupage", "Pincel para Decoupage", "MDF Bandeja Retangular", "Kit Decoupage Iniciante"
  ];
  decoupageNames.forEach((nome, i) => {
    const preco = +(Math.random() * 30 + 3).toFixed(2);
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: "decoupage", subcategoria: i < 2 ? "papeis-decoupage" : i < 5 ? "colas-vernizes" : "bases-mdf",
      marca: i < 5 ? "Acrilex" : "Toke e Crie", marcaId: i < 5 ? "b1" : "b12",
      preco, parcelas: 3, estoque: Math.floor(Math.random() * 30 + 5),
      imagens: [img()], descricao: `${nome} para trabalhos de decoupage artesanal.`,
      tags: i === 0 ? ["lançamento"] : i === 9 ? ["mais vendido"] : [], sku: `DEC-${String(id).padStart(4, "0")}`,
    });
  });

  // Madeira (8)
  const madeiraNames = [
    "Caixa MDF Lisa 20x15cm", "Bandeja MDF Retangular", "Porta-Retrato MDF", "Porta-Joias MDF Redondo",
    "Letras MDF 10cm", "Placa MDF Decorativa", "Porta-Chaves MDF", "Mini Cômoda MDF 3 gavetas"
  ];
  madeiraNames.forEach((nome, i) => {
    const preco = +(Math.random() * 50 + 10).toFixed(2);
    const hasDiscount = i % 3 === 0;
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: "madeira", subcategoria: i < 3 ? "pecas-mdf" : i < 5 ? "caixas" : "bandejas",
      marca: "Artesanato Brasil", marcaId: "b19",
      preco, precoPromocional: hasDiscount ? +(preco * 0.8).toFixed(2) : undefined,
      desconto: hasDiscount ? 20 : undefined, parcelas: 6, estoque: Math.floor(Math.random() * 20 + 2),
      imagens: [img()], descricao: `${nome} em MDF de qualidade para pintura e decoração.`,
      tags: hasDiscount ? ["oferta"] : [], sku: `MAD-${String(id).padStart(4, "0")}`,
    });
  });

  // Scrapbook (8)
  const scrapNames = [
    "Papel Scrapbook 30x30 Floral", "Papel Scrapbook 30x30 Listras", "Kit Adesivos 3D",
    "Furador Cantoneira", "Furador Círculo 2cm", "Fita Washi Tape 15mm", "Carimbo Borracha", "Álbum Scrapbook A4"
  ];
  scrapNames.forEach((nome, i) => {
    const preco = +(Math.random() * 25 + 4).toFixed(2);
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: "scrapbook", subcategoria: i < 2 ? "papeis-scrapbook" : i < 4 ? "adesivos" : "furadores",
      marca: i < 4 ? "Toke e Crie" : "Litoarte", marcaId: i < 4 ? "b12" : "b13",
      preco, parcelas: 3, estoque: Math.floor(Math.random() * 40 + 5),
      imagens: [img()], descricao: `${nome} para projetos criativos de scrapbook.`,
      tags: i < 2 ? ["lançamento"] : [], sku: `SCR-${String(id).padStart(4, "0")}`,
    });
  });

  // Cavaletes (6)
  const cavaleteNames = [
    "Cavalete de Mesa Compacto", "Cavalete de Mesa Ajustável", "Cavalete de Chão Tripé",
    "Cavalete Studio Profissional", "Cavalete de Campo Portátil", "Mini Cavalete Decorativo"
  ];
  cavaleteNames.forEach((nome, i) => {
    const preco = +(Math.random() * 200 + 30).toFixed(2);
    const hasDiscount = i === 2;
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: "cavaletes", subcategoria: i < 2 ? "cavaletes-mesa" : "cavaletes-chao",
      marca: "Trident", marcaId: "b16",
      preco, precoPromocional: hasDiscount ? +(preco * 0.85).toFixed(2) : undefined,
      desconto: hasDiscount ? 15 : undefined, parcelas: 12, estoque: Math.floor(Math.random() * 10 + 1),
      imagens: [img()], descricao: `${nome} em madeira maciça. Ideal para pintura em tela.`,
      tags: hasDiscount ? ["oferta"] : i === 0 ? ["mais vendido"] : [], sku: `CAV-${String(id).padStart(4, "0")}`,
    });
  });

  // Extra products for Outlet (6 extra)
  ["Caneta Nanquim 0.3", "Kit Pastel Seco 24", "Paleta Plástica Oval", "Estilete Artístico", "Fita Crepe 24mm", "Godê Cerâmica"].forEach((nome, i) => {
    const preco = +(Math.random() * 35 + 5).toFixed(2);
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: i < 3 ? "desenho" : "tintas", marca: "Pentel", marcaId: "b7",
      preco, precoPromocional: +(preco * 0.6).toFixed(2), desconto: 40,
      parcelas: 3, estoque: Math.floor(Math.random() * 8 + 1),
      imagens: [img()], descricao: `${nome} — produto em promoção especial.`,
      tags: ["oferta", "outlet"], sku: `OUT-${String(id).padStart(4, "0")}`,
    });
  });

  return products;
}

export const products = generateProducts();

export const getProductBySlug = (slug: string) => products.find(p => p.slug === slug);
export const getProductsByCategory = (cat: string) => products.filter(p => p.categoria === cat);
export const getProductsByTag = (tag: string) => products.filter(p => p.tags.includes(tag));
export const getProductsByBrand = (brandId: string) => products.filter(p => p.marcaId === brandId);
export const searchProducts = (query: string) => {
  const q = query.toLowerCase();
  return products.filter(p => p.nome.toLowerCase().includes(q) || p.categoria.toLowerCase().includes(q) || p.marca.toLowerCase().includes(q));
};

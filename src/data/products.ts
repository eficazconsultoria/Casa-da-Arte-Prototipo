export interface ProductVariation {
  numero: number;
  preco: number;
  estoque: number;
}

export interface ColorVariation {
  corNome: string;
  corCodigo: string;
  preco: number;
  estoque: number;
  imagem: string;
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
  tipoProduto?: "pincel" | "tinta";
  temNumeracao?: boolean;
  variacoes?: ProductVariation[];
  temVariacoesCor?: boolean;
  variacoesCores?: ColorVariation[];
}

function generateProducts(): Product[] {
  const products: Product[] = [];
  let id = 1;

  // Tintas (15 products)
  // Paint color names and codes for variations
  const paintColors = [
    { corNome: "BRANCO", corCodigo: "01" },
    { corNome: "AMARELO CLARO", corCodigo: "02" },
    { corNome: "AMARELO OURO", corCodigo: "03" },
    { corNome: "LARANJA", corCodigo: "04" },
    { corNome: "VERMELHO VIVO", corCodigo: "05" },
    { corNome: "VERMELHO CARMIM", corCodigo: "06" },
    { corNome: "ROSA", corCodigo: "07" },
    { corNome: "MAGENTA", corCodigo: "08" },
    { corNome: "VIOLETA", corCodigo: "09" },
    { corNome: "AZUL TURQUESA", corCodigo: "10" },
    { corNome: "AZUL CELESTE", corCodigo: "11" },
    { corNome: "AZUL COBALTO", corCodigo: "12" },
    { corNome: "VERDE FOLHA", corCodigo: "13" },
    { corNome: "VERDE MUSGO", corCodigo: "14" },
    { corNome: "MARROM", corCodigo: "15" },
    { corNome: "OCRE", corCodigo: "16" },
    { corNome: "PRETO", corCodigo: "17" },
    { corNome: "INCOLOR", corCodigo: "18" },
  ];

  const tintaNames = [
    "Tinta Acrílica Fosca 37ml", "Tinta Acrílica Brilhante 60ml", "Tinta a Óleo 20ml",
    "Aquarela em Pastilha 12 cores", "Tinta para Tecido 37ml", "Tinta Acrílica 250ml",
    "Aquarela Líquida 30ml", "Tinta Spray 400ml", "Tinta Acrílica Metalizada 37ml",
    "Tinta para Cerâmica 37ml", "Tinta Vitral 37ml", "Tinta Dimensional 35ml",
    "Tinta PVA 100ml", "Tinta Guache 15ml", "Tinta Nanquim 20ml"
  ];
  const tintaImages = [
    "https://casadaarte.vtexassets.com/arquivos/ids/310321-600-0/174420-kit-c-5-pinceis-ovalados-yj-190007-66939.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/263355-600-0/184766_43952.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/199862-600-0/pincel-284-1-.jpg",
  ];
  const tintaSubs = ["tinta-acrilica", "tinta-acrilica", "tinta-oleo", "aquarela", "tinta-tecido",
    "tinta-acrilica", "aquarela", "tinta-acrilica", "tinta-acrilica", "tinta-tecido",
    "tinta-acrilica", "tinta-acrilica", "tinta-acrilica", "aquarela", "tinta-acrilica"];
  tintaNames.forEach((nome, i) => {
    const preco = +(Math.random() * 40 + 5).toFixed(2);
    const hasDiscount = i % 3 === 0;
    const desc = hasDiscount ? Math.floor(Math.random() * 25 + 5) : 0;
    // First 8 paint products get color variations
    const hasCores = i < 8;
    const variacoesCores = hasCores
      ? paintColors.map(c => ({
          ...c,
          preco: +(preco + Math.random() * 2 - 1).toFixed(2),
          estoque: c.corCodigo === "09" || c.corCodigo === "18" ? 0 : Math.floor(Math.random() * 20 + 1),
          imagem: tintaImages[i % tintaImages.length],
        }))
      : undefined;
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: "tintas", subcategoria: tintaSubs[i], marca: i < 5 ? "Acrilex" : i < 10 ? "Corfix" : "Winsor & Newton",
      marcaId: i < 5 ? "b1" : i < 10 ? "b3" : "b8",
      preco, precoPromocional: hasDiscount ? +(preco * (1 - desc / 100)).toFixed(2) : undefined,
      desconto: hasDiscount ? desc : undefined, parcelas: 6, estoque: Math.floor(Math.random() * 50 + 1),
      imagens: [tintaImages[i % tintaImages.length]], descricao: `${nome} de alta qualidade para trabalhos artísticos profissionais e amadores.`,
      especificacoes: { "Volume": nome.match(/\d+ml/)?.[0] || "N/A", "Acabamento": i % 2 === 0 ? "Fosco" : "Brilhante" },
      tags: hasDiscount ? ["oferta"] : i < 3 ? ["lançamento"] : ["mais vendido"], sku: `TIN-${String(id).padStart(4, "0")}`,
      tipoProduto: hasCores ? "tinta" : undefined,
      temVariacoesCor: hasCores || undefined,
      variacoesCores,
    });
  });

  // Pincéis (15 products - com variações)
  const pincelNames = [
    "Pincel Chato Sintético Suave Condor - Ref. 284", "Pincel Artístico Chato Condor - Ref. 441", "Pincel Filete Liner Sintético Condor - Ref. 422",
    "Pincel Filete Condor - Ref. 409", "Pincel Pituá Condor Ref. 462", "Pincel Orelha de Boi Condor - Ref. 421",
    "Pincel Artístico Chato Condor - Ref. 456", "Pincel Aquarela Foundation Sintético Winsor & Newton", "Pincel Orelha de Boi Condor - Ref. 484",
    "Kit Pincéis Lavados Ovalados Nylon Red Collection", "Kit Pincéis 6 peças", "Pincel para Aquarela Série 770",
    "Pincel Oval Série 550", "Pincel Modelar Série 330", "Pincel Extra Longo Série 88"
  ];
  const pincelImages = [
    "https://casadaarte.vtexassets.com/arquivos/ids/199862-600-0/pincel-284-1-.jpg",
    "https://casadaarte.vteximg.com.br/arquivos/pincel%20441.jpg",
    "https://casadaarte.vteximg.com.br/arquivos/Pincel%20Filete%20Liner%20Sintetico%20CondorRef422%20pai.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/199516-600-0/pincel-409-2-.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/308611-600-0/462-1.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/198984-600-0/pincel-421-1-.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/198947-600-0/pincel-456-1-.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/263355-600-0/184766_43952.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/199016-600-0/pincel-484-1-.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/310321-600-0/174420-kit-c-5-pinceis-ovalados-yj-190007-66939.jpg",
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
      imagens: [pincelImages[i % pincelImages.length]], descricao: `${nome} ideal para pintura artística. Cerdas macias de alta durabilidade.`,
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
  const desenhoImages = [
    "https://casadaarte.vtexassets.com/arquivos/ids/325242-600-0/201088-transfer-de-imagem-pequeno-98x15-tis-091-small-passaros-97910.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/321323-600-0/158742-papel-decoup--2378-flor-lavanda-98727.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/312318-600-0/3876-stencil-sp--04x30-070-grama-89062.jpg",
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
      imagens: [desenhoImages[i % desenhoImages.length]], descricao: `${nome} — material de qualidade para desenho artístico e técnico.`,
      tags: i < 2 ? ["mais vendido"] : hasDiscount ? ["oferta"] : ["lançamento"], sku: `DES-${String(id).padStart(4, "0")}`,
    });
  });

  // Decoupage (10)
  const decoupageNames = [
    "Transfer de Imagem Litoarte Small Pássaros 9.8 x 15 cm", "Papel de Seda para Decoupage Opapel Flor Lavanda",
    "Guardanapo Decoupage Ambiente Velas Brancas", "Transfer Termocolante Bobbie Goods Dupla Inverno",
    "Transfer de Imagem Litoarte Máquina Fotográfica", "Guardanapo Decoupage Ambiente Padaria Natal",
    "Papel de Seda Decoupage Opapel Flor Rosa Paris", "Transfer Têxtil Litoarte Chá e Xícaras",
    "Stencil de Acetato para Pintura OPA Grama", "Kit Decoupage Iniciante"
  ];
  const decoupageImages = [
    "https://casadaarte.vtexassets.com/arquivos/ids/325242-600-0/201088-transfer-de-imagem-pequeno-98x15-tis-091-small-passaros-97910.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/321323-600-0/158742-papel-decoup--2378-flor-lavanda-98727.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/318741-600-0/194954-guard--c-02-33310805-white-candles-95923.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/325232-600-0/199944-transfer-termocolante-bob-goods-45x45---dupla-inverno-86765.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/325230-600-0/195050-transfer-de-imagem-pequeno-98x15-tis-005-maquina-fotografica-72759.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/318637-600-0/185903-guard--c-02-33317925-bakery-95851.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/321347-600-0/161934-papel-decoup--2524-flor-rosa-paris-98761.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/323629-600-0/199182-transfer-textil-24x7-ttb4-019-cha-e-xicaras-101400.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/312318-600-0/3876-stencil-sp--04x30-070-grama-89062.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/325237-600-0/199949-transfer-termocolante-bob-goods-45x45---ursos-pintando-86790.jpg",
  ];
  decoupageNames.forEach((nome, i) => {
    const preco = +(Math.random() * 30 + 3).toFixed(2);
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: "decoupage", subcategoria: i < 2 ? "papeis-decoupage" : i < 5 ? "colas-vernizes" : "bases-mdf",
      marca: i < 5 ? "Litoarte" : "OPA", marcaId: i < 5 ? "b13" : "b12",
      preco, parcelas: 3, estoque: Math.floor(Math.random() * 30 + 5),
      imagens: [decoupageImages[i]], descricao: `${nome} para trabalhos de decoupage artesanal.`,
      tags: i === 0 ? ["lançamento"] : i === 9 ? ["mais vendido"] : [], sku: `DEC-${String(id).padStart(4, "0")}`,
    });
  });

  // Madeira (8)
  const madeiraNames = [
    "Caixa Tampa Sapato MDF 30 x 20 x 12 cm", "Placa Redonda Lisa MDF 15 cm",
    "Caixa Trabalhada com Fecho e Dobradiças MDF", "Caixa Tampa Sapato MDF 15 x 15 x 06 cm",
    "Porta Panetone Casinha Natal MDF 500g", "Porta Panetone Neve 500gr MDF",
    "Kit Caixas Tampa Sapato MDF 08x08 10 un", "Recorte em MDF Letra I"
  ];
  const madeiraImages = [
    "https://casadaarte.vtexassets.com/arquivos/ids/240326-600-0/caixa-tampa-sapato-c20x30cm.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/232922-600-0/placa-redonda-3mm-madeira-nova-ideia-15cm.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/227468-600-0/caixa-trabalhada-com-fecho-e-dobradicas-MDF-Madeira-Crua-Tamanho-225-x-13-x-09-cm.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/200940-600-0/Tampa-Sapato-15-15-6-1-.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/205839-600-0/Porta-panetone-casa-500g.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/205841-600-0/Porta-Panetone-Nevado-500g.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/178329-600-0/kit-caixa-tampa-sapato.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/250665-600-0/Letra-em-pe-I_1.jpg",
  ];
  madeiraNames.forEach((nome, i) => {
    const preco = +(Math.random() * 50 + 10).toFixed(2);
    const hasDiscount = i % 3 === 0;
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: "madeira", subcategoria: i < 3 ? "pecas-mdf" : i < 5 ? "caixas" : "bandejas",
      marca: "Mad. Carmindo", marcaId: "b19",
      preco, precoPromocional: hasDiscount ? +(preco * 0.8).toFixed(2) : undefined,
      desconto: hasDiscount ? 20 : undefined, parcelas: 6, estoque: Math.floor(Math.random() * 20 + 2),
      imagens: [madeiraImages[i]], descricao: `${nome} em MDF de qualidade para pintura e decoração.`,
      tags: hasDiscount ? ["oferta"] : [], sku: `MAD-${String(id).padStart(4, "0")}`,
    });
  });

  // Scrapbook (8)
  const scrapNames = [
    "Papel Scrapbook 30x30 Floral", "Papel Scrapbook 30x30 Listras", "Kit Adesivos 3D",
    "Furador Cantoneira", "Furador Círculo 2cm", "Fita Washi Tape 15mm", "Carimbo Borracha", "Álbum Scrapbook A4"
  ];
  const scrapImages = [
    "https://casadaarte.vtexassets.com/arquivos/ids/321323-600-0/158742-papel-decoup--2378-flor-lavanda-98727.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/321347-600-0/161934-papel-decoup--2524-flor-rosa-paris-98761.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/325237-600-0/199949-transfer-termocolante-bob-goods-45x45---ursos-pintando-86790.jpg",
  ];
  scrapNames.forEach((nome, i) => {
    const preco = +(Math.random() * 25 + 4).toFixed(2);
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: "scrapbook", subcategoria: i < 2 ? "papeis-scrapbook" : i < 4 ? "adesivos" : "furadores",
      marca: i < 4 ? "Toke e Crie" : "Litoarte", marcaId: i < 4 ? "b12" : "b13",
      preco, parcelas: 3, estoque: Math.floor(Math.random() * 40 + 5),
      imagens: [scrapImages[i % scrapImages.length]], descricao: `${nome} para projetos criativos de scrapbook.`,
      tags: i < 2 ? ["lançamento"] : [], sku: `SCR-${String(id).padStart(4, "0")}`,
    });
  });

  // Cavaletes (6)
  const cavaleteNames = [
    "Cavalete de Mesa Compacto", "Cavalete de Mesa Ajustável", "Cavalete de Chão Tripé",
    "Cavalete Studio Profissional", "Cavalete de Campo Portátil", "Mini Cavalete Decorativo"
  ];
  const cavaleteImages = [
    "https://casadaarte.vtexassets.com/arquivos/ids/240326-600-0/caixa-tampa-sapato-c20x30cm.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/205839-600-0/Porta-panetone-casa-500g.jpg",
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
      imagens: [cavaleteImages[i % cavaleteImages.length]], descricao: `${nome} em madeira maciça. Ideal para pintura em tela.`,
      tags: hasDiscount ? ["oferta"] : i === 0 ? ["mais vendido"] : [], sku: `CAV-${String(id).padStart(4, "0")}`,
    });
  });

  // Extra products for Outlet (6 extra)
  const outletImages = [
    "https://casadaarte.vtexassets.com/arquivos/ids/199016-600-0/pincel-484-1-.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/308611-600-0/462-1.jpg",
    "https://casadaarte.vtexassets.com/arquivos/ids/318741-600-0/194954-guard--c-02-33310805-white-candles-95923.jpg",
  ];
  ["Caneta Nanquim 0.3", "Kit Pastel Seco 24", "Paleta Plástica Oval", "Estilete Artístico", "Fita Crepe 24mm", "Godê Cerâmica"].forEach((nome, i) => {
    const preco = +(Math.random() * 35 + 5).toFixed(2);
    products.push({
      id: `p${id++}`, nome, slug: nome.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoria: i < 3 ? "desenho" : "tintas", marca: "Pentel", marcaId: "b7",
      preco, precoPromocional: +(preco * 0.6).toFixed(2), desconto: 40,
      parcelas: 3, estoque: Math.floor(Math.random() * 8 + 1),
      imagens: [outletImages[i % outletImages.length]], descricao: `${nome} — produto em promoção especial.`,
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

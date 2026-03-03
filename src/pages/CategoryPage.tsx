import { useParams } from "react-router-dom";
import { useState, useMemo } from "react";
import { products } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import Filters, { FilterState } from "@/components/Filters";
import Layout from "@/components/layout/Layout";
import { SlidersHorizontal, X } from "lucide-react";

const CategoryPage = () => {
  const { slug, sub } = useParams();
  const category = getCategoryBySlug(slug || "");
  const [filters, setFilters] = useState<FilterState | null>(null);
  const [page, setPage] = useState(1);
  const [mobileFilters, setMobileFilters] = useState(false);
  const perPage = 12;

  const baseProducts = useMemo(() => {
    let prods = products.filter(p => p.categoria === slug);
    if (sub) prods = prods.filter(p => p.subcategoria === sub);
    return prods;
  }, [slug, sub]);

  const filteredProducts = useMemo(() => {
    let prods = [...baseProducts];
    if (filters) {
      if (filters.priceMin > 0) prods = prods.filter(p => (p.precoPromocional ?? p.preco) >= filters.priceMin);
      if (filters.priceMax < 500) prods = prods.filter(p => (p.precoPromocional ?? p.preco) <= filters.priceMax);
      if (filters.selectedBrands.length > 0) prods = prods.filter(p => filters.selectedBrands.includes(p.marca));
      if (filters.selectedSubs.length > 0) prods = prods.filter(p => p.subcategoria && filters.selectedSubs.includes(p.subcategoria));
      if (filters.inStock) prods = prods.filter(p => p.estoque > 0);
      switch (filters.sortBy) {
        case "menor-preco": prods.sort((a, b) => (a.precoPromocional ?? a.preco) - (b.precoPromocional ?? b.preco)); break;
        case "maior-preco": prods.sort((a, b) => (b.precoPromocional ?? b.preco) - (a.precoPromocional ?? a.preco)); break;
        case "lancamentos": prods.sort((a, b) => (a.tags.includes("lançamento") ? -1 : 1)); break;
      }
    }
    return prods;
  }, [baseProducts, filters]);

  const totalPages = Math.ceil(filteredProducts.length / perPage);
  const paginated = filteredProducts.slice((page - 1) * perPage, page * perPage);
  const brandList = [...new Set(baseProducts.map(p => p.marca))];
  const subList = [...new Set(baseProducts.map(p => p.subcategoria).filter(Boolean))] as string[];

  return (
    <Layout>
      <div className="container py-4">
        <Breadcrumbs items={[
          { label: category?.name || slug || "", href: sub ? `/categoria/${slug}` : undefined },
          ...(sub ? [{ label: sub }] : []),
        ]} />

        <div className="bg-primary text-primary-foreground rounded-md py-8 px-6 mb-6">
          <h1 className="text-2xl font-bold">{category?.name || slug}</h1>
          <p className="text-sm opacity-80 mt-1">{filteredProducts.length} produtos encontrados</p>
        </div>

        {/* Mobile filter toggle */}
        <button onClick={() => setMobileFilters(true)}
          className="md:hidden flex items-center gap-2 border rounded-md px-4 py-2 text-sm mb-4">
          <SlidersHorizontal className="h-4 w-4" /> Filtros
        </button>

        <div className="flex gap-6">
          {/* Desktop filters */}
          <Filters brands={brandList} subcategories={subList} onFilterChange={setFilters}
            className="hidden md:block w-60 flex-shrink-0" />

          {/* Mobile filters overlay */}
          {mobileFilters && (
            <div className="fixed inset-0 bg-background z-50 overflow-y-auto p-4 md:hidden">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold">Filtros</h2>
                <button onClick={() => setMobileFilters(false)}><X className="h-5 w-5" /></button>
              </div>
              <Filters brands={brandList} subcategories={subList} onFilterChange={(f) => { setFilters(f); setMobileFilters(false); }} />
            </div>
          )}

          {/* Product grid */}
          <div className="flex-1">
            {paginated.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {paginated.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-12">Nenhum produto encontrado.</p>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button key={i} onClick={() => { setPage(i + 1); window.scrollTo(0, 0); }}
                    className={`px-3 py-1.5 text-sm rounded-md border ${page === i + 1 ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}>
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CategoryPage;

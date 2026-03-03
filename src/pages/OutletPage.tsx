import { useState, useMemo } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Filters, { FilterState } from "@/components/Filters";
import Breadcrumbs from "@/components/Breadcrumbs";
import Layout from "@/components/layout/Layout";
import { SlidersHorizontal, X } from "lucide-react";

const OutletPage = () => {
  const [filters, setFilters] = useState<FilterState | null>(null);
  const [mobileFilters, setMobileFilters] = useState(false);

  const outletProducts = useMemo(() => {
    let prods = products.filter(p => p.tags.includes("outlet") || (p.desconto && p.desconto >= 20));
    if (filters) {
      if (filters.priceMin > 0) prods = prods.filter(p => (p.precoPromocional ?? p.preco) >= filters.priceMin);
      if (filters.priceMax < 500) prods = prods.filter(p => (p.precoPromocional ?? p.preco) <= filters.priceMax);
      if (filters.selectedBrands.length > 0) prods = prods.filter(p => filters.selectedBrands.includes(p.marca));
      if (filters.inStock) prods = prods.filter(p => p.estoque > 0);
      if (filters.sortBy === "menor-preco") prods.sort((a, b) => (a.precoPromocional ?? a.preco) - (b.precoPromocional ?? b.preco));
      if (filters.sortBy === "maior-preco") prods.sort((a, b) => (b.precoPromocional ?? b.preco) - (a.precoPromocional ?? a.preco));
    }
    return prods;
  }, [filters]);

  const brandList = [...new Set(outletProducts.map(p => p.marca))];

  return (
    <Layout>
      <div className="container py-4">
        <Breadcrumbs items={[{ label: "Outlet" }]} />
        <div className="bg-sale text-sale-foreground rounded-md py-8 px-6 mb-6">
          <h1 className="text-2xl font-bold">🏷️ Outlet</h1>
          <p className="text-sm opacity-90 mt-1">Produtos com descontos imperdíveis — até 50% OFF!</p>
        </div>

        <button onClick={() => setMobileFilters(true)} className="md:hidden flex items-center gap-2 border rounded-md px-4 py-2 text-sm mb-4">
          <SlidersHorizontal className="h-4 w-4" /> Filtros
        </button>

        {mobileFilters && (
          <div className="fixed inset-0 bg-background z-50 overflow-y-auto p-4 md:hidden">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold">Filtros</h2>
              <button onClick={() => setMobileFilters(false)}><X className="h-5 w-5" /></button>
            </div>
            <Filters brands={brandList} onFilterChange={(f) => { setFilters(f); setMobileFilters(false); }} />
          </div>
        )}

        <div className="flex gap-6">
          <Filters brands={brandList} onFilterChange={setFilters} className="hidden md:block w-60 flex-shrink-0" />
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {outletProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OutletPage;

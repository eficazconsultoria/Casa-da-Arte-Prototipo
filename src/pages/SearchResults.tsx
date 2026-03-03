import { useSearchParams } from "react-router-dom";
import { searchProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import Layout from "@/components/layout/Layout";

const SearchResults = () => {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const results = searchProducts(q);

  return (
    <Layout>
      <div className="container py-4">
        <Breadcrumbs items={[{ label: `Busca: "${q}"` }]} />
        <h1 className="text-xl font-bold mb-1">Resultados para "{q}"</h1>
        <p className="text-sm text-muted-foreground mb-6">{results.length} produtos encontrados</p>
        {results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {results.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <p className="text-muted-foreground py-12 text-center">Nenhum produto encontrado. Tente outro termo.</p>
        )}
      </div>
    </Layout>
  );
};

export default SearchResults;

import { Link, useParams } from "react-router-dom";
import { brands } from "@/data/brands";
import { getProductsByBrand } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import Layout from "@/components/layout/Layout";

const BrandsPage = () => {
  const { slug } = useParams();

  // Brand detail page
  if (slug) {
    const brand = brands.find(b => b.slug === slug);
    const prods = brand ? getProductsByBrand(brand.id) : [];
    return (
      <Layout>
        <div className="container py-4">
          <Breadcrumbs items={[{ label: "Marcas", href: "/marcas" }, { label: brand?.name || slug }]} />
          <h1 className="text-2xl font-bold mb-6">{brand?.name}</h1>
          {prods.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {prods.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <p className="text-muted-foreground py-8">Nenhum produto encontrado para esta marca.</p>
          )}
        </div>
      </Layout>
    );
  }

  // Brands listing A-Z
  const sorted = [...brands].sort((a, b) => a.name.localeCompare(b.name));
  const letters = [...new Set(sorted.map(b => b.name[0].toUpperCase()))];

  return (
    <Layout>
      <div className="container py-6">
        <h1 className="text-2xl font-bold mb-6">Marcas</h1>
        <div className="flex flex-wrap gap-2 mb-6">
          {letters.map(l => (
            <a key={l} href={`#letter-${l}`} className="w-8 h-8 flex items-center justify-center border rounded text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
              {l}
            </a>
          ))}
        </div>
        {letters.map(l => (
          <div key={l} id={`letter-${l}`} className="mb-6">
            <h2 className="text-lg font-bold border-b pb-1 mb-3">{l}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {sorted.filter(b => b.name[0].toUpperCase() === l).map(b => (
                <Link key={b.id} to={`/marcas/${b.slug}`}
                  className="border rounded-md px-4 py-3 text-sm font-medium hover:bg-secondary hover:shadow-sm transition-all">
                  {b.name}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default BrandsPage;

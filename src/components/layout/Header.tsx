import { Link, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.png";
import { Search, User, ClipboardList, ShoppingCart, Menu, X } from "lucide-react";
import { useState, useRef } from "react";
import { useCart } from "@/contexts/CartContext";
import { searchProducts } from "@/data/products";

const Header = () => {
  const { totalItems } = useCart();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<{ nome: string; slug: string }[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const timeoutRef = useRef<number>();

  const handleSearch = (value: string) => {
    setQuery(value);
    clearTimeout(timeoutRef.current);
    if (value.length > 1) {
      timeoutRef.current = window.setTimeout(() => {
        const results = searchProducts(value).slice(0, 6);
        setSuggestions(results.map(p => ({ nome: p.nome, slug: p.slug })));
        setShowSuggestions(true);
      }, 200);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      navigate(`/busca?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="bg-background border-b sticky top-0 z-40">
      <div className="container flex items-center justify-between py-3 gap-4">
        {/* Mobile menu toggle */}
        <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menu">
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Logo */}
        <Link to="/" className="flex-shrink-0 bg-secondary rounded-md px-3 py-1">
          <img src={logo} alt="Casa da Arte" className="h-10 md:h-12 w-auto" />
        </Link>

        {/* Search */}
        <form onSubmit={submitSearch} className="hidden md:flex flex-1 max-w-xl relative">
          <div className="flex w-full border rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-ring">
            <input
              type="text" value={query} onChange={e => handleSearch(e.target.value)}
              onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              placeholder="O que você está buscando?"
              className="flex-1 px-4 py-2.5 text-sm outline-none bg-background"
              aria-label="Buscar produtos"
            />
            <button type="submit" className="bg-primary text-primary-foreground px-4" aria-label="Buscar">
              <Search className="h-4 w-4" />
            </button>
          </div>
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-background border rounded-b-md shadow-lg z-50 mt-0.5">
              {suggestions.map((s, i) => (
                <Link key={i} to={`/produto/${s.slug}`} className="block px-4 py-2 text-sm hover:bg-secondary transition-colors"
                  onClick={() => setShowSuggestions(false)}>
                  {s.nome}
                </Link>
              ))}
            </div>
          )}
        </form>

        {/* Icons */}
        <div className="flex items-center gap-1 md:gap-3">
          <Link to="/conta" className="p-2 hover:bg-secondary rounded-md transition-colors" aria-label="Minha conta">
            <User className="h-5 w-5" />
          </Link>
          <Link to="/conta/pedidos" className="p-2 hover:bg-secondary rounded-md transition-colors hidden md:flex" aria-label="Meus pedidos">
            <ClipboardList className="h-5 w-5" />
          </Link>
          <Link to="/carrinho" className="p-2 hover:bg-secondary rounded-md transition-colors relative" aria-label="Carrinho">
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-sale text-sale-foreground text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile search */}
      <div className="md:hidden px-4 pb-3">
        <form onSubmit={submitSearch} className="flex border rounded-md overflow-hidden">
          <input type="text" value={query} onChange={e => handleSearch(e.target.value)}
            placeholder="O que você está buscando?" className="flex-1 px-3 py-2 text-sm outline-none bg-background" aria-label="Buscar produtos" />
          <button type="submit" className="bg-primary text-primary-foreground px-3" aria-label="Buscar">
            <Search className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Mobile menu drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[120px] bg-background z-50 overflow-y-auto animate-slide-in">
          <nav className="flex flex-col p-4 gap-1">
            {["Toda Loja", "Decoupage", "Desenho", "Madeira", "Pincéis", "Scrapbook", "Cavaletes", "Tintas", "Atacado", "Marcas", "Outlet"].map(cat => {
              const slug = cat.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
              const link = ["atacado", "marcas", "outlet"].includes(slug) ? `/${slug}` : `/categoria/${slug}`;
              return (
                <Link key={cat} to={link} className="px-4 py-3 text-sm font-medium hover:bg-secondary rounded-md"
                  onClick={() => setMobileMenuOpen(false)}>
                  {cat}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

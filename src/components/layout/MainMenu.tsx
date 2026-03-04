import { Link } from "react-router-dom";
import { useState } from "react";
import { categories } from "@/data/categories";

const MainMenu = () => {
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);

  const menuItems = categories.filter(c => !["c9", "c10", "c11"].includes(c.id));
  const specialItems = categories.filter(c => ["c9", "c10", "c11"].includes(c.id));

  return (
    <nav className="bg-menu-bg text-menu-fg hidden md:block relative" aria-label="Menu principal">
      <div className="container">
        <ul className="flex items-center justify-between w-full">
          {[...menuItems, ...specialItems].map(cat => {
            const slug = cat.slug;
            const link = ["atacado", "marcas", "outlet"].includes(slug) ? `/${slug}` : `/categoria/${slug}`;
            const hasSubs = cat.subcategories && cat.subcategories.length > 0;
            return (
              <li key={cat.id} className="relative"
                onMouseEnter={() => setHoveredCat(cat.id)}
                onMouseLeave={() => setHoveredCat(null)}>
                <Link to={link}
                  className="block px-3 py-3 text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap">
                  {cat.name}
                </Link>
                {hasSubs && hoveredCat === cat.id && (
                  <div className="absolute top-full left-0 bg-background text-foreground border shadow-lg rounded-b-md min-w-[200px] z-50">
                    {cat.subcategories!.map(sub => (
                      <Link key={sub.id} to={`/categoria/${slug}/${sub.slug}`}
                        className="block px-4 py-2.5 text-sm hover:bg-secondary transition-colors">
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default MainMenu;

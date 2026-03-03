import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FiltersProps {
  brands: string[];
  subcategories?: string[];
  onFilterChange: (filters: FilterState) => void;
  className?: string;
}

export interface FilterState {
  priceMin: number;
  priceMax: number;
  selectedBrands: string[];
  selectedSubs: string[];
  inStock: boolean;
  sortBy: string;
}

const Filters = ({ brands, subcategories, onFilterChange, className }: FiltersProps) => {
  const [filters, setFilters] = useState<FilterState>({
    priceMin: 0, priceMax: 500, selectedBrands: [], selectedSubs: [], inStock: false, sortBy: "relevancia"
  });
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({ preco: true, marca: true, sub: true });

  const update = (partial: Partial<FilterState>) => {
    const next = { ...filters, ...partial };
    setFilters(next);
    onFilterChange(next);
  };

  const toggle = (section: string) => setOpenSections(p => ({ ...p, [section]: !p[section] }));

  const toggleArrayItem = (arr: string[], item: string) =>
    arr.includes(item) ? arr.filter(a => a !== item) : [...arr, item];

  return (
    <aside className={className}>
      {/* Sort */}
      <div className="mb-4">
        <label className="text-sm font-semibold block mb-2">Ordenar por</label>
        <select value={filters.sortBy} onChange={e => update({ sortBy: e.target.value })}
          className="w-full border rounded-md px-3 py-2 text-sm bg-background">
          <option value="relevancia">Relevância</option>
          <option value="menor-preco">Menor preço</option>
          <option value="maior-preco">Maior preço</option>
          <option value="mais-vendidos">Mais vendidos</option>
          <option value="lancamentos">Lançamentos</option>
        </select>
      </div>

      {/* Price */}
      <div className="mb-4 border-t pt-4">
        <button onClick={() => toggle("preco")} className="flex items-center justify-between w-full text-sm font-semibold mb-2">
          Preço {openSections.preco ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.preco && (
          <div className="flex gap-2">
            <input type="number" placeholder="Min" value={filters.priceMin || ""} onChange={e => update({ priceMin: +e.target.value })}
              className="w-1/2 border rounded px-2 py-1.5 text-sm bg-background" />
            <input type="number" placeholder="Max" value={filters.priceMax === 500 ? "" : filters.priceMax} onChange={e => update({ priceMax: +e.target.value || 500 })}
              className="w-1/2 border rounded px-2 py-1.5 text-sm bg-background" />
          </div>
        )}
      </div>

      {/* Brands */}
      {brands.length > 0 && (
        <div className="mb-4 border-t pt-4">
          <button onClick={() => toggle("marca")} className="flex items-center justify-between w-full text-sm font-semibold mb-2">
            Marca {openSections.marca ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {openSections.marca && (
            <div className="space-y-1 max-h-40 overflow-y-auto">
              {brands.map(b => (
                <label key={b} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={filters.selectedBrands.includes(b)}
                    onChange={() => update({ selectedBrands: toggleArrayItem(filters.selectedBrands, b) })} />
                  {b}
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Subcategories */}
      {subcategories && subcategories.length > 0 && (
        <div className="mb-4 border-t pt-4">
          <button onClick={() => toggle("sub")} className="flex items-center justify-between w-full text-sm font-semibold mb-2">
            Tipo {openSections.sub ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {openSections.sub && (
            <div className="space-y-1">
              {subcategories.map(s => (
                <label key={s} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={filters.selectedSubs.includes(s)}
                    onChange={() => update({ selectedSubs: toggleArrayItem(filters.selectedSubs, s) })} />
                  {s}
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* In stock */}
      <div className="border-t pt-4">
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="checkbox" checked={filters.inStock} onChange={e => update({ inStock: e.target.checked })} />
          Somente disponíveis
        </label>
      </div>
    </aside>
  );
};

export default Filters;

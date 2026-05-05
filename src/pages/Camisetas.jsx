// ============================================================
// CAMISETAS — Página de listagem de camisetas com filtros
// ✏️ Para adicionar/remover modelos: edite o array MODELS
// ✏️ Para mudar os filtros: edite as variáveis selectedSizes, selectedColors, selectedModels, priceRange
// ✏️ Para mudar o título da página: edite o <h1> "Camisetas Religiosas"
// ✏️ A lógica de filtragem está na variável 'filtered'
// ============================================================
import { useState, useEffect } from 'react';
import { lojaClient } from '@/api/lojaClient';
import { CAMISETA_DEMO_PRODUCTS, mergeCamisetasCatalog } from '@/data/camisetaDemos';
import { useOutletContext } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { Search, SlidersHorizontal, X } from 'lucide-react';

export default function Camisetas() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedModels, setSelectedModels] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [showFilters, setShowFilters] = useState(false);
  const { loadCart } = useOutletContext();

  useEffect(() => {
    lojaClient.entities.Product.filter({ category: 'camiseta' }, '-created_date')
      .then((remote) => setProducts(mergeCamisetasCatalog(remote)))
      .catch(() => setProducts(CAMISETA_DEMO_PRODUCTS))
      .finally(() => setLoading(false));
  }, []);

  const allSizes = [...new Set(products.flatMap((p) => p.sizes || []))].sort();
  const allColors = [...new Set(products.map((p) => p.color).filter(Boolean))];
  const maxPrice = products.length > 0 ? Math.ceil(Math.max(...products.map((p) => p.price))) : 500;
  const MODELS = ['feminino', 'adulto', 'infantil'];

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchSize = selectedSizes.length === 0 || (p.sizes || []).some((s) => selectedSizes.includes(s));
    const matchColor = selectedColors.length === 0 || selectedColors.includes(p.color);
    const matchModel = selectedModels.length === 0 || selectedModels.includes(p.model);
    const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    return matchSearch && matchSize && matchColor && matchModel && matchPrice;
  });

  const activeFiltersCount = selectedSizes.length + selectedColors.length + selectedModels.length +
    (priceRange[0] > 0 || priceRange[1] < maxPrice ? 1 : 0);

  const toggleSize = (size) =>
    setSelectedSizes((prev) => prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]);

  const toggleColor = (color) =>
    setSelectedColors((prev) => prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]);

  const toggleModel = (model) =>
    setSelectedModels((prev) => prev.includes(model) ? prev.filter((m) => m !== model) : [...prev, model]);

  const clearFilters = () => { setSelectedSizes([]); setSelectedColors([]); setSelectedModels([]); setPriceRange([0, maxPrice]); };

  const addToCart = async (product) => {
    await lojaClient.entities.CartItem.create({
      product_id: product.id,
      product_name: product.name,
      product_image: product.image_url,
      price: product.price,
      quantity: 1,
    });
    loadCart();
    toast.success('Adicionado ao carrinho!');
  };

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-xs font-body font-semibold tracking-[0.3em] text-accent mb-3">
            COLEÇÃO
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
            Camisetas Religiosas
          </h1>
        </motion.div>

        {/* Search + Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-10 space-y-4"
        >
          <div className="flex gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar camiseta..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-card border border-border rounded-full font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full border font-body text-sm font-medium transition-all ${
                showFilters || activeFiltersCount > 0
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border hover:border-accent/40'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtros
              {activeFiltersCount > 0 && (
                <span className="w-5 h-5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>
            {activeFiltersCount > 0 && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1.5 px-4 py-3 rounded-full border border-border text-sm font-body text-muted-foreground hover:text-accent hover:border-accent/40 transition-all"
              >
                <X className="w-3.5 h-3.5" /> Limpar
              </button>
            )}
          </div>

          {/* Filter panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="p-6 bg-card rounded-2xl border border-border flex flex-wrap gap-8">
                  {allSizes.length > 0 && (
                    <div>
                      <p className="text-xs font-body font-semibold tracking-[0.15em] text-foreground/50 mb-3">TAMANHO</p>
                      <div className="flex flex-wrap gap-2">
                        {allSizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => toggleSize(size)}
                            className={`min-w-[44px] h-10 px-3 rounded-xl border text-sm font-body font-medium transition-all ${
                              selectedSizes.includes(size)
                                ? 'border-accent bg-accent/10 text-accent'
                                : 'border-border hover:border-accent/40 text-foreground/70'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {allColors.length > 0 && (
                    <div>
                      <p className="text-xs font-body font-semibold tracking-[0.15em] text-foreground/50 mb-3">COR</p>
                      <div className="flex flex-wrap gap-2">
                        {allColors.map((color) => (
                          <button
                            key={color}
                            onClick={() => toggleColor(color)}
                            className={`px-4 h-10 rounded-xl border text-sm font-body font-medium transition-all ${
                              selectedColors.includes(color)
                                ? 'border-accent bg-accent/10 text-accent'
                                : 'border-border hover:border-accent/40 text-foreground/70'
                            }`}
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Modelo */}
                  <div>
                    <p className="text-xs font-body font-semibold tracking-[0.15em] text-foreground/50 mb-3">MODELO</p>
                    <div className="flex flex-wrap gap-2">
                      {MODELS.map((model) => (
                        <button
                          key={model}
                          onClick={() => toggleModel(model)}
                          className={`px-4 h-10 rounded-xl border text-sm font-body font-medium capitalize transition-all ${
                            selectedModels.includes(model)
                              ? 'border-accent bg-accent/10 text-accent'
                              : 'border-border hover:border-accent/40 text-foreground/70'
                          }`}
                        >
                          {model}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Preço */}
                  <div className="w-full">
                    <p className="text-xs font-body font-semibold tracking-[0.15em] text-foreground/50 mb-3">
                      PREÇO: R$ {priceRange[0].toFixed(0)} – R$ {priceRange[1].toFixed(0)}
                    </p>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-body text-muted-foreground">R$ 0</span>
                      <div className="flex-1 flex flex-col gap-2">
                        <input
                          type="range"
                          min={0}
                          max={maxPrice}
                          step={5}
                          value={priceRange[0]}
                          onChange={(e) => setPriceRange([Math.min(Number(e.target.value), priceRange[1] - 5), priceRange[1]])}
                          className="w-full accent-accent"
                        />
                        <input
                          type="range"
                          min={0}
                          max={maxPrice}
                          step={5}
                          value={priceRange[1]}
                          onChange={(e) => setPriceRange([priceRange[0], Math.max(Number(e.target.value), priceRange[0] + 5)])}
                          className="w-full accent-accent"
                        />
                      </div>
                      <span className="text-xs font-body text-muted-foreground">R$ {maxPrice}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Products grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-heading text-xl text-foreground/40">Nenhum produto encontrado</p>
            <p className="text-sm text-muted-foreground mt-2 font-body">Tente outro termo de busca</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                featured={idx === 2 && filtered.length > 3}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
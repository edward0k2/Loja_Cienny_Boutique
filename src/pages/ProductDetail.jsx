// ============================================================
// PRODUCT DETAIL — Página de detalhe de produto
// ✏️ Para mudar o número do WhatsApp: edite wa.me/558792536500 no botão COMPRAR VIA WHATSAPP
// ✏️ Para mudar o botão voltar: edite o <Link to="/camisetas">
// ✏️ Validação de tamanho obrigatório: função addToCart verifica se selectedSize está preenchido
// ✏️ Para remover obrigatoriedade de tamanho: remova o bloco if (!selectedSize) em addToCart
// ============================================================
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { lojaClient } from '@/api/lojaClient';
import { getDemoProductById } from '@/data/catalog';
import { useOutletContext } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Check, ZoomIn, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function ProductDetail() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);
  const [adding, setAdding] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const { loadCart } = useOutletContext();
  const collectionPath =
    product?.category === 'chaveiro' ? '/chaveiros' : product?.category === 'novidade' ? '/' : '/camisetas';

  useEffect(() => {
    setLoading(true);
    setSelectedSize(null);
    const demo = getDemoProductById(productId);
    if (demo) {
      setProduct(demo);
      setLoading(false);
      return;
    }
    lojaClient.entities.Product.get(productId)
      .then(setProduct)
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [productId]);

  const addToCart = async () => {
    if (!product) return;
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      toast.error('Por favor, selecione um tamanho antes de adicionar ao carrinho.');
      return;
    }
    setAdding(true);
    await lojaClient.entities.CartItem.create({
      product_id: product.id,
      product_name: product.name,
      product_image: product.image_url,
      price: product.price,
      size: selectedSize || '',
      quantity: 1,
    });
    loadCart?.();
    toast.success('Adicionado ao carrinho!');
    setTimeout(() => setAdding(false), 1500);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20 gap-4">
        <p className="font-heading text-2xl text-foreground/40">Produto não encontrado</p>
        <Link to="/" className="text-accent font-body text-sm hover:underline">
          Voltar ao início
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to={collectionPath}
            className="inline-flex items-center gap-2 text-sm font-body text-muted-foreground hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar à coleção
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="sticky top-28 aspect-[3/4] rounded-3xl overflow-hidden bg-muted">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Ampliar imagem do produto"
                className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-background/90 text-foreground shadow-lg border border-border backdrop-blur-md flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <ZoomIn className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:py-8"
          >
            <span className="text-xs font-body font-semibold tracking-[0.2em] text-accent uppercase">
              {product.category}
            </span>

            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-light mt-3 leading-tight">
              {product.name}
            </h1>

            {product.color && (
              <p className="font-body text-muted-foreground mt-2">{product.color}</p>
            )}

            <p className="font-heading text-3xl font-semibold mt-6">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </p>

            {product.description && (
              <p className="font-body text-muted-foreground mt-6 leading-relaxed">
                {product.description}
              </p>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-8">
                <p className="text-xs font-body font-semibold tracking-[0.15em] text-foreground/50 mb-3">
                  TAMANHO
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] h-12 px-4 rounded-xl border text-sm font-body font-medium transition-all duration-200 ${
                        selectedSize === size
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

            {/* Add to cart */}
            <button
              onClick={addToCart}
              disabled={adding}
              className="mt-10 w-full py-4 bg-foreground text-background font-body text-sm font-semibold tracking-[0.15em] rounded-full hover:bg-accent hover:text-accent-foreground transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {adding ? (
                <>
                  <Check className="w-4 h-4" />
                  ADICIONADO!
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  ADICIONAR AO CARRINHO
                </>
              )}
            </button>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/558792536500?text=${encodeURIComponent(`Olá! Tenho interesse na ${product.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full py-4 border border-border text-foreground font-body text-sm font-semibold tracking-[0.15em] rounded-full hover:border-accent hover:text-accent transition-all duration-300 flex items-center justify-center gap-2"
            >
              COMPRAR VIA WHATSAPP
            </a>
          </motion.div>
        </div>
      </div>

      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Fechar imagem ampliada"
            className="absolute top-4 right-4 md:top-8 md:right-8 w-11 h-11 rounded-full bg-card text-foreground border border-border shadow-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={product.image_url}
            alt={product.name}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}



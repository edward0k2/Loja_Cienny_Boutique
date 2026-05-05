// ============================================================
// CART DRAWER — Gaveta lateral do carrinho
// ✏️ Para mudar o número do WhatsApp de checkout:
//    edite wa.me/558792536500 dentro da função handleCheckout
// ✏️ Para mudar o estilo dos itens: edite o <motion.div> dentro do map
// ✏️ Para mudar o botão de finalizar: edite o <button> no rodapé
// ============================================================
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { lojaClient } from '@/api/lojaClient';

export default function CartDrawer({ isOpen, onClose, cartItems, onRefresh }) {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const updateQuantity = async (item, delta) => {
    const newQty = item.quantity + delta;
    if (newQty <= 0) {
      await lojaClient.entities.CartItem.delete(item.id);
    } else {
      await lojaClient.entities.CartItem.update(item.id, { quantity: newQty });
    }
    onRefresh();
  };

  const removeItem = async (item) => {
    await lojaClient.entities.CartItem.delete(item.id);
    onRefresh();
  };

  const handleCheckout = () => {
    const message = cartItems
      .map(
        (item) =>
          `• ${item.product_name}${item.size ? ` (${item.size})` : ''} x${item.quantity} - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}`
      )
      .join('\n');

    const totalFormatted = total.toFixed(2).replace('.', ',');
    const fullMessage = `Olá! Gostaria de fazer o seguinte pedido:\n\n${message}\n\nTotal: R$ ${totalFormatted}`;
    const whatsappUrl = `https://wa.me/558792536500?text=${encodeURIComponent(fullMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-background shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-accent" />
                <h2 className="font-heading text-2xl font-semibold">Seu Carrinho</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-foreground/5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-16 h-16 text-foreground/10 mb-4" />
                  <p className="font-heading text-xl text-foreground/40">Carrinho vazio</p>
                  <p className="text-sm text-foreground/30 mt-1 font-body">Adicione peças para começar</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 100 }}
                    className="flex gap-4 p-4 bg-card rounded-xl border border-border"
                  >
                    {item.product_image && (
                      <div className="w-20 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <img
                          src={item.product_image}
                          alt={item.product_name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading text-base font-semibold truncate">
                        {item.product_name}
                      </h3>
                      {item.size && (
                        <p className="text-xs text-muted-foreground font-body mt-0.5">
                          Tamanho: {item.size}
                        </p>
                      )}
                      <p className="text-sm font-semibold text-accent mt-1 font-body">
                        R$ {item.price.toFixed(2).replace('.', ',')}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => updateQuantity(item, -1)}
                          className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-medium font-body w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item, 1)}
                          className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item)}
                          className="ml-auto p-1.5 text-foreground/30 hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-border space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm text-muted-foreground">Total</span>
                  <span className="font-heading text-2xl font-bold">
                    R$ {total.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-foreground text-background font-body text-sm font-semibold tracking-[0.15em] rounded-full hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  FINALIZAR COMPRA
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}


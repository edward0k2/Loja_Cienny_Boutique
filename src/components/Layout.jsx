// ============================================================
// LAYOUT — Estrutura global que envolve todas as páginas
// ✏️ Contém: Navbar, CartDrawer, conteúdo da página (Outlet) e Footer
// ✏️ Gerencia o estado global do carrinho (cartItems, loadCart)
// ✏️ Subscribe em tempo real às mudanças do carrinho (API da loja)
// ============================================================
import { useState, useEffect, useCallback } from 'react';
import { Outlet } from 'react-router-dom';
import { lojaClient } from '@/api/lojaClient';
import Navbar from './Navbar';
import CartDrawer from './CartDrawer';
import Footer from './Footer';

export default function Layout() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const loadCart = useCallback(async () => {
    const items = await lojaClient.entities.CartItem.list();
    setCartItems(items);
  }, []);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  useEffect(() => {
    const unsubscribe = lojaClient.entities.CartItem.subscribe(() => {
      loadCart();
    });
    return unsubscribe;
  }, [loadCart]);

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartOpen={() => setCartOpen(true)}
      />
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onRefresh={loadCart}
      />
      <main>
        <Outlet context={{ cartItems, loadCart }} />
      </main>
      <Footer />
    </div>
  );
}
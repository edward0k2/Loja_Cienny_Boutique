import { useState, useEffect } from 'react'
import { lojaClient } from '@/api/lojaClient'
import { CHAVEIRO_DEMO_PRODUCTS, mergeChaveirosCatalog } from '@/data/catalog'
import { useOutletContext } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

export default function Chaveiros() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { loadCart } = useOutletContext()

  useEffect(() => {
    lojaClient.entities.Product.filter({ category: 'chaveiro' }, '-created_date')
      .then((remote) => setProducts(mergeChaveirosCatalog(remote)))
      .catch(() => setProducts(CHAVEIRO_DEMO_PRODUCTS))
      .finally(() => setLoading(false))
  }, [])

  const addToCart = async (product) => {
    await lojaClient.entities.CartItem.create({
      product_id: product.id,
      product_name: product.name,
      product_image: product.image_url,
      price: product.price,
      quantity: 1,
    })
    loadCart()
    toast.success('Adicionado ao carrinho!')
  }

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-xs font-body font-semibold tracking-[0.3em] text-accent mb-3">
            ACESSORIOS
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
            Chaveiros Personalizados
          </h1>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

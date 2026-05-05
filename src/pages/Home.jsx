import { useState, useEffect } from 'react'
import { lojaClient } from '@/api/lojaClient'
import {
  CHAVEIRO_DEMO_PRODUCTS,
  DEMO_PRODUCTS,
  mergeCollectionCatalog,
} from '@/data/catalog'
import { useOutletContext } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import ProductCard from '../components/ProductCard'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { loadCart } = useOutletContext()

  useEffect(() => {
    lojaClient.entities.Product.list('-created_date', 9)
      .then((remote) => setProducts(mergeCollectionCatalog(remote)))
      .catch(() => setProducts(DEMO_PRODUCTS.slice(0, 9)))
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
    <>
      <HeroSection />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-body font-semibold tracking-[0.3em] text-accent mb-3">
            CURADORIA
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
            Nossa Colecao
          </h2>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {products.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                featured={idx === 0}
              />
            ))}
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-body font-semibold tracking-[0.3em] text-accent mb-3">
            ACESSORIOS
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
            Chaveiros Personalizados
          </h2>
          <p className="font-body text-muted-foreground mt-4 max-w-md mx-auto">
            Modelos delicados para presentear ou carregar sua fe todos os dias.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {CHAVEIRO_DEMO_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>
    </>
  )
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductCard({ product, onAddToCart, featured = false }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={featured ? 'md:col-span-2' : ''}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/produto/${product.id}`} className="block group">
        <div className="relative overflow-hidden rounded-2xl bg-muted aspect-[3/4]">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Hover overlay */}
          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-foreground/10 backdrop-blur-[2px]"
          />

          {/* Quick add button */}
          <motion.button
            initial={false}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="absolute bottom-4 left-4 right-4 py-3 bg-background/90 backdrop-blur-md text-foreground rounded-xl flex items-center justify-center gap-2 font-body text-xs font-semibold tracking-[0.15em] hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
          >
            <ShoppingBag className="w-4 h-4" />
            ADICIONAR
          </motion.button>

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-background/80 backdrop-blur-md text-[10px] font-body font-semibold tracking-[0.2em] text-foreground/70 rounded-full uppercase">
              {product.category}
            </span>
          </div>
        </div>

        <div className="mt-4 px-1">
          <h3 className="font-heading text-lg md:text-xl font-medium text-foreground group-hover:text-accent transition-colors duration-300">
            {product.name}
          </h3>
          {product.color && (
            <p className="text-xs font-body text-muted-foreground mt-0.5">{product.color}</p>
          )}
          <p className="font-body text-base font-semibold text-foreground mt-1">
            R$ {product.price.toFixed(2).replace('.', ',')}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

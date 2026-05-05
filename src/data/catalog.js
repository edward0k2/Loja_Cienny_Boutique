import {
  CAMISETA_DEMO_PRODUCTS,
  getCamisetaDemoById,
  mergeCamisetasCatalog,
} from './camisetaDemos'
import diaDasMaesImg from '../img/Dia-das-maes.jpeg'

export const HOME_NOVIDADE_PRODUCT = {
  id: 'novidade-dia-das-maes',
  name: 'Camiseta Dia das Maes',
  description: 'Edicao especial para presentear no Dia das Maes.',
  price: 69.9,
  category: 'novidade',
  color: 'Especial',
  model: 'feminino',
  sizes: ['P', 'M', 'G', 'GG'],
  image_url: diaDasMaesImg,
}

export const CHAVEIRO_DEMO_PRODUCTS = [
  {
    id: 'chaveiro-demo-fe',
    name: 'Chaveiro Fe Dourado',
    description:
      'Chaveiro em acrilico premium com acabamento dourado, argola resistente e detalhe religioso delicado.',
    price: 24.9,
    category: 'chaveiro',
    color: 'Dourado',
    image_url:
      'https://images.unsplash.com/photo-1611505908502-5b67e53e3a76?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'chaveiro-demo-graca',
    name: 'Chaveiro Graca Rose',
    description:
      'Acessorio leve com placa rose, ideal para bolsa, mochila ou molho de chaves.',
    price: 22.9,
    category: 'chaveiro',
    color: 'Rose',
    image_url:
      'https://images.unsplash.com/photo-1600721391776-b5cd0e0048f9?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'chaveiro-demo-luz',
    name: 'Chaveiro Luz Perolado',
    description:
      'Modelo perolado com brilho suave e mensagem minimalista para presentear.',
    price: 26.5,
    category: 'chaveiro',
    color: 'Perolado',
    image_url:
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80&auto=format&fit=crop',
  },
]

export const DEMO_PRODUCTS = [...CAMISETA_DEMO_PRODUCTS, ...CHAVEIRO_DEMO_PRODUCTS]

export function getDemoProductById(id) {
  return (
    getCamisetaDemoById(id) ??
    CHAVEIRO_DEMO_PRODUCTS.find((p) => p.id === id) ??
    (HOME_NOVIDADE_PRODUCT.id === id ? HOME_NOVIDADE_PRODUCT : null)
  )
}

export function mergeChaveirosCatalog(remote) {
  const list = Array.isArray(remote) ? remote : []
  const demoIds = new Set(CHAVEIRO_DEMO_PRODUCTS.map((p) => p.id))
  const fromApi = list.filter((p) => !demoIds.has(p.id))
  return [...CHAVEIRO_DEMO_PRODUCTS, ...fromApi]
}

export function mergeCollectionCatalog(remote) {
  const list = Array.isArray(remote) ? remote : []
  const demoIds = new Set(DEMO_PRODUCTS.map((p) => p.id))
  const fromApi = list.filter((p) => !demoIds.has(p.id))
  return [...DEMO_PRODUCTS, ...fromApi].slice(0, 9)
}

export { CAMISETA_DEMO_PRODUCTS, mergeCamisetasCatalog }

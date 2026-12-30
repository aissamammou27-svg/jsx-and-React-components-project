import product from './product'

export default function Image() {
  return <img className="product-photo" src={product.image} alt={product.name} />
}

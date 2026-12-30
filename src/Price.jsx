import product from './product'

export default function Price() {
  return <p className="fs-3 fw-semibold mb-0">${product.price.toFixed(2)}</p>
}

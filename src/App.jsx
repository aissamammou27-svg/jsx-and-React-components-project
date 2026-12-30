import { useState } from 'react'
import Name from './Name'
import Price from './Price'
import Description from './Description'
import Image from './Image'
import product from './product'

export default function App() {
  const [quantity, setQuantity] = useState(1)
  const [bag, setBag] = useState(0)
  const [liked, setLiked] = useState(false)

  function addToBag() {
    setBag(bag + quantity)
    setQuantity(1)
    document.querySelector('#bag').showModal()
  }

  return (
    <div className="store mx-auto px-3 px-md-4">
      <header className="d-flex align-items-center justify-content-between py-4">
        <div className="brand d-flex align-items-center gap-2">
          <i className="bi bi-soundwave" />Waveroom
        </div>
        <button className="btn rounded-pill border border-secondary-subtle px-3 fw-semibold"
          onClick={() => document.querySelector('#bag').showModal()}>
          <i className="bi bi-bag me-2" />Bag ({bag})
        </button>
      </header>

      <main className="d-flex align-items-center py-3 py-md-5">
        <article className="card w-100 border-0 overflow-hidden">
          <div className="row g-0">
            <div className="col-lg-6 position-relative">
              <Image />
              <span className="series position-absolute rounded-pill bg-white">
                Studio series
              </span>
            </div>

            <div className="col-lg-6">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="category">Wireless headphones</span>
                  <button className="btn favorite rounded-circle border" aria-label="Favorite"
                    aria-pressed={liked} onClick={() => setLiked(!liked)}>
                    <i className={liked ? 'bi bi-heart-fill text-danger' : 'bi bi-heart'} />
                  </button>
                </div>
                <Name />
                <Price />
                <Description />
                <div className="d-flex align-items-center gap-2 border-top pt-4 mb-4">
                  <span className="swatch rounded-circle" />
                  <span className="fw-semibold">Matte black</span>
                </div>
                <div className="d-flex gap-3">
                  <div className="counter d-flex align-items-center rounded-pill border">
                    <button className="btn border-0" aria-label="Decrease quantity"
                      disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)}>−</button>
                    <output className="fw-semibold text-center">{quantity}</output>
                    <button className="btn border-0" aria-label="Increase quantity"
                      onClick={() => setQuantity(quantity + 1)}>+</button>
                  </div>
                  <button className="btn btn-dark rounded-pill flex-fill fw-semibold py-3" onClick={addToBag}>
                    Add to bag <i className="bi bi-arrow-right ms-2" />
                  </button>
                </div>
                <div className="shipping mt-4 d-flex align-items-center justify-content-center gap-2">
                  <i className="bi bi-truck fs-5" />Free shipping and 30-day returns
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>

      <dialog id="bag" aria-labelledby="bag-title" className="border-0 rounded-4 p-4">
        <form method="dialog" className="d-flex justify-content-between align-items-center mb-4">
          <h2 id="bag-title" className="h4 fw-bold mb-0">Your bag</h2>
          <button className="btn-close" aria-label="Close" />
        </form>
        {bag === 0 ? <p>Your bag is empty.</p> : (
          <>
            <div className="d-flex justify-content-between border-top pt-3">
              <span>{product.name} × {bag}</span>
              <strong>${(product.price * bag).toFixed(2)}</strong>
            </div>
            <button className="btn btn-link text-secondary p-0 mt-3" onClick={() => setBag(0)}>
              Remove
            </button>
          </>
        )}
      </dialog>
    </div>
  )
}

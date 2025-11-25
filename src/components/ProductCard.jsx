
// src/components/ProductCard.jsx
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem } from '../redux/cartSlice'

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const inCart = useSelector((state) => !!state.cart.items[product.id])

  function handleAdd() {
    dispatch(addItem(product))
  }

  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.name} className="product-thumb" />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button disabled={inCart} onClick={handleAdd} className="btn">
        {inCart ? 'Added' : 'Add to Cart'}
      </button>
    </div>
  )
}

export default ProductCard

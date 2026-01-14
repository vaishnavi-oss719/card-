

// const ProductCard = ({ product, addToCart }) => {
//   return (
//     <div className="product-card">
//       <img
//         src={product.image}
//         alt={product.title}
//         className="product-image"
//       />

//       <h3 className="product-title">{product.title}</h3>

//       <p className="product-price">${product.price}</p>

//       {/* spacer */}
//       <div className="card-spacer"></div>

//       {/* bottom fixed row */}
//       <div className="card-footer">
//         <span className="product-rating">
//           ⭐ {product.rating?.rate} ({product.rating?.count})
//         </span>

//         <button className="add-btn" onClick={() => addToCart(product)}>
//          Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;





const ProductCard = ({
  product,
  addToCart,
}) => {

  
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />

      <h3 className="product-title">{product.title}</h3>

      {/* spacer */}
      <div className="card-spacer"></div>

      {/* 🔥 bottom row */}
      <div className="card-footer">
  {/* ROW 1 */}
  <div className="footer-row">
    <span className="wishlist">🤍{product.wishlist?.rate}</span>
    <button className="product-price">₹ {product.price}</button>
  </div>

  {/* ROW 2 */}
  <div className="footer-row">
    <span className="product-rating">
      ⭐ {product.rating?.rate} ({product.rating?.count})
    </span>

    <button
      className="add-btn"
      onClick={() => addToCart(product)}
    >
      Add to Cart
    </button>
  </div>
</div>
</div>
  );
}
export default ProductCard;

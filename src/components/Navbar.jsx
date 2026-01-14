const Navbar = ({ cartCount, openModal }) => {
  return (
    <nav className="navbar">
      <h2>My Store</h2>
      <div className="navbar-icons">
        <i className="fa-regular fa-heart wishlist"></i>
        <i className="fa-regular fa-user login"></i>
        <button className="cart-btn" onClick={openModal}>
          Cart ({cartCount})
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
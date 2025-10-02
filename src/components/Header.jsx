import { Link } from "react-router-dom";

const Header = () => {
  const getCartItemCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    return cart.reduce((total, item) => total + item.quantity, 0);
  };
  const cartItemCount = getCartItemCount();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>Paradise Nursery</h1>
            <p>Where Green Meets Serenity</p>
          </div>
          <nav className="nav">
            <Link to="/">Home</Link>
            <Link to="/plants">Plants</Link>
            <Link to="/cart" className="cart-icon-link">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {cartItemCount > 0 && (
                <span className="cart-badge">{cartItemCount}</span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

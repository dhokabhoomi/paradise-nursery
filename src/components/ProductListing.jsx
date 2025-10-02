import { useState } from "react";
import { Link } from "react-router-dom";
import { plantsData } from "../data/plants";

const ProductListing = () => {
  const [plants] = useState(plantsData);

  const addToCart = (plant) => {
    const currentCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItem = currentCart.find((item) => item.id === plant.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      currentCart.push({ ...plant, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(currentCart));
    alert(`${plant.name} added to cart!`);
  };

  return (
    <div className="container">
      <section className="products-section">
        <h2 className="section-title">Plants</h2>

        <div>
          <h3 className="category-title">Air Purifying Plants</h3>

          <div className="plant-grid">
            {plants.map((plant) => (
              <div key={plant.id} className="plant-card">
                {/* Plant Image */}
                <div className="plant-image-container">
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="plant-image"
                    onError={(e) => {
                      // Fallback if image fails to load
                      e.target.style.display = "none";
                    }}
                  />
                </div>

                <div className="plant-header">
                  <div className="plant-name">{plant.name}</div>
                  {plant.onSale && <span className="sale-badge">SALE</span>}
                </div>

                <div className="plant-price">${plant.price}</div>

                <div className="plant-description">{plant.description}</div>

                <button
                  onClick={() => addToCart(plant)}
                  className="btn"
                  style={{ width: "100%" }}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="skills-network">
        © This is intended as a product safety project to alert consumers here.
      </div>
    </div>
  );
};

export default ProductListing;

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { plantsData } from "../data/plants";

const PlantDetails = () => {
  const { id } = useParams();
  const [plant, setPlant] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const foundPlant = plantsData.find((p) => p.id === parseInt(id));
    setPlant(foundPlant);
  }, [id]);

  const handleAddToCart = () => {
    const currentCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItem = currentCart.find((item) => item.id === plant.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      currentCart.push({ ...plant, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(currentCart));
    setAddedToCart(true);
  };

  if (!plant) {
    return (
      <div className="container">
        <div className="section">
          <h2>Plant not found</h2>
          <Link to="/plants" className="btn">
            Back to Plants
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <section className="plant-detail-section">
        <h2 className="section-title">Plants</h2>

        <div>
          <h3 className="category-title">Air Purifying Plants</h3>

          <div className="plant-detail-card">
            {/* Plant Image */}
            <div className="plant-detail-image-container">
              <img
                src={plant.image}
                alt={plant.name}
                className="plant-detail-image"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>

            <div className="plant-detail-header">
              <div className="plant-detail-name">{plant.name}</div>
              {plant.onSale && <span className="sale-badge">SALE</span>}
            </div>

            <div className="plant-detail-price">${plant.price}</div>

            <div className="plant-detail-description">{plant.description}</div>

            <button
              onClick={handleAddToCart}
              className="btn"
              style={{
                backgroundColor: addedToCart ? "#27ae60" : "#4a7c2a",
                minWidth: "150px",
              }}
            >
              {addedToCart ? "Added to Cart" : "Add to Cart"}
            </button>
          </div>
        </div>
      </section>

      <div className="skills-network">
        Skills Network - a brief description, and an option to add
      </div>
    </div>
  );
};

export default PlantDetails;

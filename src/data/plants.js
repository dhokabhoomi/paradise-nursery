// Import all plant images
import snakePlant from "../assets/plants/snake-plant.jpg";
import spiderPlant from "../assets/plants/spider-plant.jpg";
import peaceLily from "../assets/plants/peace-lily.jpg";
import bostonFern from "../assets/plants/boston-fern.jpg";

export const plantsData = [
  {
    id: 1,
    name: "Snake Plant",
    price: 15,
    onSale: false,
    description: "Produces oxygen at night, improving air quality.",
    category: "Air Purifying Plants",
    image: snakePlant, // Use the imported image
  },
  {
    id: 2,
    name: "Spider Plant",
    price: 12,
    onSale: false,
    description: "Filters formaldehyde and xylene from the air.",
    category: "Air Purifying Plants",
    image: spiderPlant,
  },
  {
    id: 3,
    name: "Peace Lily",
    price: 18,
    onSale: false,
    description: "Removes mold spores and purifies the air.",
    category: "Air Purifying Plants",
    image: peaceLily,
  },
  {
    id: 4,
    name: "Boston Fern",
    price: 16,
    onSale: false,
    description: "Natural humidifier that removes pollutants.",
    category: "Air Purifying Plants",
    image: bostonFern,
  },
];

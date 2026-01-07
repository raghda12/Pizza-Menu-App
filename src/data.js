import focaccia from "./pizzas/focaccia.jpg";
import margherita from "./pizzas/margherita.jpg";
import spinaci from "./pizzas/spinaci.jpg";
import funghi from "./pizzas/funghi.jpg";
import salamino from "./pizzas/salamino.jpg";
import prosciutto from "./pizzas/prosciutto.jpg";
const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: focaccia,
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: margherita,
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: spinaci,
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: funghi,
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: salamino,
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: prosciutto,
    soldOut: false,
  },
];
export function Header() {
  return (
    <div className="header">
      <h1>Fast React Pizza Co.</h1>
    </div>
  );
}

export function Menu() {
  const pizzas = pizzaData;
  const numPizzas = pizzas.length;
  return (
    <div className="menu">
      <h2>Our Menu</h2>

      {numPizzas > 0 && (
        <>
          <p>
            Authentic Italian cuisine. 6 creative dishes to choose from. All our
            pizzas are made with fresh ingredients.
          </p>
          <ul className="pizzas">
            {pizzas.map((pizza) => (
              <Pizza key={pizza.name} piazzaOdj={pizza} />
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
export function Pizza({ piazzaOdj }) {
  return (
    <li className={`pizza ${piazzaOdj.soldOut ? "sold-out" : ""}`}>
      <img src={piazzaOdj.photoName} alt={piazzaOdj.name} />
      <div>
        <h3>{piazzaOdj.name}</h3>
        <p>{piazzaOdj.ingredients}</p>
        {/* {piazzaOdj.soldOut ? (
          <span className="sold-out">SOLD OUT</span>
        ) : (
          <span>{piazzaOdj.price}$</span>
        )} */}
        <span>{piazzaOdj.soldOut ? "SOLD OUT" : piazzaOdj.price}</span>
      </div>
    </li>
  );
}
export function Footer() {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;

  return (
    <footer className="footer">
      {isOpen ? (
        <Order closeHour={closeHour} />
      ) : (
        <p>
          We're happy to welcome you between {openHour}:00 open until
          {closeHour}
          :00.
        </p>
      )}
    </footer>
  );
}

function Order({ closeHour }) {
  return (
    <div className="order">
      <p>We are open until {closeHour}:00. Come visit us or order online.</p>
      <button className="btn">Order</button>
    </div>
  );
}

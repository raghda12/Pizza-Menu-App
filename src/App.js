import logo from "./logo.svg";
import "./App.css";
import { Footer, Header, Menu } from "./data.js";
import "./index.css";
function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

export default App;

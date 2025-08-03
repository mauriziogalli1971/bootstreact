import Alerts from "./pages/Alerts.jsx";
import Badges from "./pages/Badges.jsx";
import Cards from "./pages/Cards.jsx";
import Accordions from "./pages/Accordions.jsx";
import Buttons from "./pages/Buttons.jsx";

function App() {
  return (
    <main className="container-xxl bd-gutter mt-3 my-md-4 bd-layout">
      <Accordions />
      <Alerts />
      <Badges />
      <Buttons />
      <Cards />
    </main>
  );
}
export default App;

import NavBar from "./components/navbar";
import Hero from "./components/hero";
import Analytics from "./components/analytics";
import NewLetter from "./components/newsletter";
import Cards from "./components/cards";
import Footer from "./components/footer";

export default function App() {
  return (
    <>
      <NavBar />
      <Hero />
      <Analytics />
      <NewLetter />
      <Cards />
      <Footer />
    </>
  );
}

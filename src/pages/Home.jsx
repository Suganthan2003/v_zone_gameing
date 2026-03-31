import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Services from "../components/Services/Services";
import Gallery from "../components/Gallery/Gallery";
import Contact from "../components/Contact/Contact";

function Home() {
  return (
// Home.jsx
<>
  <section id="home"><Hero /></section>
  <section id="about"><About /></section>
  <section id="services"><Services /></section>
  <section id="gallery"><Gallery /></section>
  <section id="contact"><Contact /></section>
</>
  );
}

export default Home;
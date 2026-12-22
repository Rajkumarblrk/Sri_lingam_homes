import Header from "./header";
import Hero from "./hero";
import Projects from "./projects";
import Services from "./services";
import Footer from "./footer";
import Motion from "./motion";
import "./home.css";

const fonts =
  "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap";

export default function Home() {
  return (
    <div className="home">
      <link rel="stylesheet" href={fonts} precedence="default" />
      <Motion />
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Services />
      </main>
      <Footer />
    </div>
  );
}
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      {/* <h1 class="inline-block bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-5xl font-bold text-transparent">
    
      </h1> */}
      <NavBar />
      <Hero />
      <Footer />
    </div>
  );
};

export default App;

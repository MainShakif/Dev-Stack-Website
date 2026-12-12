import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Technologies from "./components/technologies/Technologies";
import { Suspense } from "react";

const App = () => {
  const fetchTechnologiesData = async () => {
    const res = await fetch("/data.json");

    const data = await res.json();

    return data;
  };

  const technologiesPromise = fetchTechnologiesData();

  return (
    <div>
      {/* <NavBar />
      <Hero /> */}
      <Suspense fallback={<p>Loading........</p>}>
        <Technologies technologiesPromise={technologiesPromise} />
      </Suspense>
      <Footer />
    </div>
  );
};

export default App;

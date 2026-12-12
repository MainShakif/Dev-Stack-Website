import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Technologies from "./components/technologies/Technologies";
import { Suspense, useState } from "react";
import toast from "react-hot-toast";
import TechListsBox from "./components/technologies/TechListsBox";

const App = () => {
  const [selectedStack, setSelectedStack] = useState([]);

  const fetchTechnologiesData = async () => {
    const res = await fetch("/data.json");
    const data = await res.json();
    return data;
  };

  const technologiesPromise = fetchTechnologiesData();

  return (
    <div>
      <NavBar />
      <Hero />

      <section className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start max-w-7xl mx-auto px-5 mt-10">
        <div className="lg:col-span-3">
          <Suspense fallback={<p>Loading........</p>}>
            <Technologies
              technologiesPromise={technologiesPromise}
              selectedStack={selectedStack}
              setSelectedStack={setSelectedStack}
            />
          </Suspense>
        </div>

        <div className="lg:col-span-1">
          <TechListsBox
          // selectedStack={selectedStack}
          // setSelectedStack={setSelectedStack}
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default App;

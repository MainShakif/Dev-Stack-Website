import Navbar from "./components/NavBar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Technologies from "./components/technologies/Technologies";
import { Suspense, useMemo, useState } from "react";
import toast from "react-hot-toast";
import TechListsBox from "./components/technologies/TechListsBox";

const App = () => {
  const fetchTechnologiesData = async () => {
    const res = await fetch("/data.json");
    const data = await res.json();
    return data;
  };

  const technologiesPromise = useMemo(() => fetchTechnologiesData(), []);

  const [selectedStack, setSelectedStack] = useState([]);

  // Add to Stack
  const onAdd = (tech) => {
    const alreadyAdded = selectedStack.some((item) => item.id === tech.id);

    if (alreadyAdded) {
      toast.error("This technology is already in your stack!");
      return;
    }

    setSelectedStack((prevStack) => [...prevStack, tech]);
    toast.success("Technology added to your stack!");
  };

  // Remove Single Technology
  const handleRemove = (id) => {
    setSelectedStack((prevStack) => prevStack.filter((item) => item.id !== id));
    toast.success("Technology removed!");
  };

  // Remove All Technologies
  const handleRemoveAll = () => {
    setSelectedStack([]);
    toast.success("Stack cleared!");
  };

  return (
    <div>
      <Navbar />
      <Hero />
      <section className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start max-w-7xl mx-auto px-5 mt-10">
        <div className="lg:col-span-3">
          <Suspense fallback={<p>Loading........</p>}>
            <Technologies
              technologiesPromise={technologiesPromise}
              onAdd={onAdd}
              selectedStack={selectedStack}
            />
          </Suspense>
        </div>

        <div className="lg:col-span-1">
          <TechListsBox
            selectedStack={selectedStack}
            handleRemove={handleRemove}
            handleRemoveAll={handleRemoveAll}
          />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default App;

import { use } from "react";
import TechnologyCard from "./TechnologyCard";

const Technology = ({ technology, selectedStack, setSelectedStack }) => {
  return (
    <div>
      <TechnologyCard
        technology={technology}
        selectedStack={selectedStack}
        setSelectedStack={setSelectedStack}
      />
    </div>
  );
};

export default Technology;

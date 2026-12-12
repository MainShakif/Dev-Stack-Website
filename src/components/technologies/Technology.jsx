import { use } from "react";
import TechnologyCard from "./TechnologyCard";

const Technology = ({ technology }) => {
  return (
    <div>
      <TechnologyCard technology={technology} />
    </div>
  );
};

export default Technology;

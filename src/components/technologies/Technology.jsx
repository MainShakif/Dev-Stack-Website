import TechnologyCard from "./TechnologyCard";

const Technology = ({ technology }) => {
  console.log(technology, "from technology");
  return (
    <div>
      <TechnologyCard technology={technology} />
    </div>
  );
};

export default Technology;

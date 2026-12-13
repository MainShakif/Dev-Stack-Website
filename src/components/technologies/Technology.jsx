import TechnologyCard from "./TechnologyCard";

const Technology = ({ technology, onAdd, selectedStack }) => {
  return (
    <div>
      <TechnologyCard
        technology={technology}
        onAdd={onAdd}
        selectedStack={selectedStack}
      />
    </div>
  );
};

export default Technology;

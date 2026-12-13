import { FaStar } from "react-icons/fa";

const TechnologyCard = ({ technology, onAdd, selectedStack }) => {
  const isAdded = selectedStack.some((item) => item.id === technology.id);

  return (
    <section>
      <div className="card bg-base-100 shadow-sm px-8 py-2 space-y-5">
        <figure className="flex justify-between pl-6">
          <img className="w-8" src={technology.icon} alt={technology.name} />

          <button className="btn">{technology.badge}</button>
        </figure>

        <div className="card-body">
          <h2 className="card-title">{technology.name}</h2>
          <p>{technology.description}</p>
          <div className="card-actions justify-end"></div>
        </div>

        <div className="divider" />

        <div className="flex justify-between items-center">
          <button className="btn">{technology.category}</button>

          <h4>{technology.difficulty}</h4>

          <div className="flex justify-between items-center gap-3">
            <FaStar className="text-yellow-400" />
            <p>{technology.rating}</p>
          </div>
        </div>

        <button
          onClick={() => onAdd(technology)}
          disabled={isAdded}
          className={`btn rounded-xl ${
            isAdded ? "btn-success" : "btn-neutral"
          }`}
        >
          {isAdded ? "✓ Added to Stack" : "Add to Stack"}
        </button>
      </div>
    </section>
  );
};

export default TechnologyCard;

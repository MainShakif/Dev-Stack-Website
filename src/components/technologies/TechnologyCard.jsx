import { FaStar } from "react-icons/fa";

const TechnologyCard = ({ technology, onAdd, selectedStack }) => {
  const isAdded = selectedStack.some((item) => item.id === technology.id);

  return (
    <section>
      <div className="card bg-base-100 shadow-sm p-5 space-y-3">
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

          <div className="flex justify-between items-center">
            <FaStar className="text-yellow-400" />
            <p>{technology.rating}</p>
          </div>
        </div>

        <button
          onClick={() => onAdd(technology)}
          disabled={isAdded}
          className={`btn rounded-xl ${
            isAdded ? "btn-success" : "btn-neutral"
          } btn bg-linear-to-r from-[#FF5722] via-[#rgba(216, 27, 126, 1)] to-[#7C3AED] border-0 text-gray-900`}
        >
          {isAdded ? "✓ Added to Stack" : "Add to Stack"}
        </button>
      </div>
    </section>
  );
};

export default TechnologyCard;

import { FaStar } from "react-icons/fa";

const TechnologyCard = ({ technology }) => {
  return (
    <section>
      <div className="card bg-base-100 shadow-sm p-5 space-y-4 h-full">
        {/* Image and Badge */}
        <figure className="flex justify-between items-center">
          <img
            className="w-8 h-8 object-contain"
            src={technology.icon}
            alt={technology.name}
          />

          <button className="btn btn-sm">{technology.badge}</button>
        </figure>

        {/* Card Information */}
        <div className="space-y-3">
          <h2 className="card-title">{technology.name}</h2>

          <p className="text-sm text-gray-500">{technology.description}</p>
        </div>

        <div className="divider my-1" />

        {/* Category and Rating */}
        <div className="flex justify-between items-center gap-2 flex-wrap">
          <button className="btn btn-sm">{technology.category}</button>

          <h4 className="text-sm">{technology.difficulty}</h4>

          <div className="flex items-center gap-2">
            <FaStar className="text-yellow-400" />
            <p>{technology.rating}</p>
          </div>
        </div>

        {/* Add Button */}
        <button className="btn btn-neutral rounded-xl w-full">
          Add to Stack
        </button>
      </div>
    </section>
  );
};

export default TechnologyCard;

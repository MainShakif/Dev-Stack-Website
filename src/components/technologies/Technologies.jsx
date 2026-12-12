import { use } from "react";
import Technology from "./Technology";
import TechListsBox from "./TechListsBox";

const Technologies = ({ technologiesPromise }) => {
  const technologies = use(technologiesPromise);

  return (
    <section>
      <div className="max-w-7xl mx-auto space-y-5">
        <h2 className="text-3xl md:text-5xl font-bold text-[#0F172A]">
          Explore the{" "}
          <span className="bg-linear-to-r from-[#EC4899] to-[#8B5CF6] bg-clip-text text-transparent">
            Technologies
          </span>
        </h2>

        <p className="text-[#64748B]">
          Pick one technology per category to build your ideal stack.
        </p>
      </div>

      {/* Technology Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mt-8">
        {technologies.length === 0 ? (
          <p>No Data found</p>
        ) : (
          technologies.map((technology) => (
            <Technology key={technology.id} technology={technology} />
          ))
        )}
      </div>
    </section>
  );
};

export default Technologies;

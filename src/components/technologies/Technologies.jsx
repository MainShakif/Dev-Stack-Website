import { use, useState } from "react";
import Technology from "./Technology";

const Technologies = ({ technologiesPromise }) => {
  const technologies = use(technologiesPromise);
  return (
    <section>
      <div className="max-w-7xl mx-auto mt-10 space-y-5">
        <h2 className="text-5xl font-bold text-[#0F172A]">
          Explore the
          <span className="bg-linear-to-r from-[#EC4899]  to-[#8B5CF6] bg-clip-text text-transparent">
            Technologies
          </span>
        </h2>
        <p className="text-[#64748B]">
          Pick one technology per category to build your ideal stack.
        </p>
      </div>

      {/* -------------------------------------------------------------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-7 max-w-9xl md:max-w-7xl mx-auto mt-7 md:mt-25 p-5">
        {/* Condition check */}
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

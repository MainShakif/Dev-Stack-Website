const TechListsBox = ({ selectedStack, handleRemove, handleRemoveAll }) => {
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-4 h-fit w-full mt-2 md:mt-58">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-sm font-bold text-gray-900">
          Your Stack ({selectedStack.length})
        </h2>

        <p className="text-xs text-gray-400">
          {selectedStack.length === 0
            ? "No technologies selected yet."
            : "Your selected technologies."}
        </p>
      </div>

      {/* Empty State */}
      {selectedStack.length === 0 ? (
        <div className="border border-dashed border-gray-200 rounded-lg mt-7 p-5 flex justify-center items-center">
          <p className="text-xs text-gray-400">Your stack is empty.</p>
        </div>
      ) : (
        <>
          {/* Stack Items */}
          <div className="flex flex-col gap-3 mt-7">
            {selectedStack.map((tech) => (
              <div
                key={tech.id}
                className="flex items-center justify-between gap-3 border border-gray-200 rounded-lg p-3"
              >
                {/* Technology Info */}
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="w-8 h-8 object-contain"
                  />

                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-gray-800">
                      {tech.name}
                    </h3>

                    <p className="text-xs text-gray-400">{tech.category}</p>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => handleRemove(tech.id)}
                  className="btn btn-xs btn-circle btn-error"
                  title="Remove technology"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Remove All Button */}
          <button
            onClick={handleRemoveAll}
            className="btn btn-error btn-sm w-full mt-4"
          >
            Remove All
          </button>
        </>
      )}
    </div>
  );
};

export default TechListsBox;

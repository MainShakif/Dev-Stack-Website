const TechListsBox = () => {
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-4 h-fit w-full mt-32">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-sm font-bold text-gray-900">Your Stack</h2>

        <p className="text-xs text-gray-400">No technologies selected yet.</p>
      </div>

      {/* Empty State */}
      <div className="border border-dashed border-gray-200 rounded-lg mt-7 p-5 flex justify-center items-center">
        <p className="text-xs text-gray-400">Your stack is empty.</p>
      </div>
    </div>
  );
};

export default TechListsBox;

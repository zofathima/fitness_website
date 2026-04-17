import React from "react";

const RecipeCard = ({ index, recipeData }) => {
  console.log("Rendering RecipeCard with data:", recipeData); // Debug log to check data
  const handleCardClick = () => {
    // In a real app, use: navigate('/recipe-details')
    window.location.href = "/recipe-details";
  };

  return (
    <div className="flex items-start justify-center  p-7">
      {/* Main Container with Hover Effects:
          1. -translate-y-1 + translate-x-1: Moves it up and right
          2. shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)]: Creates the 3D "shadow block"
      */}
      <div
        className="
          group relative cursor-pointer w-120 bg-white rounded-sm overflow-hidden
          transition-all duration-300 ease-out border border-gray-200
          hover:-translate-y-2 hover:translate-x-1 
          hover:shadow-[-12px_12px_0px_0px_#0097b2]
        "
      >
        {/* Image Container */}
        <div className="relative h-100 overflow-hidden">
          <img
            src={recipeData.image}
            alt={recipeData.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
        </div>

        {/* Content Section */}
        <div className="p-5">
          <h3 className="text-xl font-bold text-gray-800 leading-tight">
            {recipeData.title}
          </h3>
          {/* <p className="mt-2 text-sm text-gray-600">{recipeData.description}</p> */}

          <div className="mt-4 flex items-center text-[#0097b2] font-semibold text-sm">
            View Recipe
            <span className="ml-1 transition-transform group-hover:translate-x-1">
              →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;

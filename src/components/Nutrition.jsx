import React from "react";
import RecipeCard from "./RecipeCard";

function Nutrition() {
  const recipeData = [
    {
      title: "Scrambled Eggs and Blueberry-Cream Toast",
      image:
        "https://i.pinimg.com/1200x/31/33/f4/3133f438a9bd60faaf4841ae10a5a814.jpg", // Replace with your uploaded image path
      description:
        "A balanced breakfast featuring fluffy eggs and fruit-topped toast.",
    },
    {
      title: "Vegan Chipotle Bowl",
      image:
        "https://eatwithclarity.com/wp-content/uploads/2020/03/vegan-buddha-bowl.jpg", // Replace with your uploaded image path
      description:
        "A colorful and nutritious bowl packed with grains, roasted veggies, and tahini dressing.",
    },
    {
      title: "Chicken Burritos",
      image:
        "https://i.pinimg.com/1200x/78/1d/38/781d380bc2ad0c6e0b7378b97c8ecf4c.jpg", // Replace with your uploaded image path
      description: "Rich and creamy pasta with sautéed mushrooms and herbs.",
    },
    {
      title: "Avocado Toast with Poached Egg",
      image:
        "https://www.downshiftology.com/wp-content/uploads/2022/08/Avocado-Toast-5.jpg", // Replace with your uploaded image path
      description:
        "Simple yet satisfying toast topped with creamy avocado and a perfectly poached egg.",
    },
    {
      title: "Berry Smoothie Bowl",
      image:
        "https://www.downshiftology.com/wp-content/uploads/2022/08/Smoothie-Bowl-1.jpg", // Replace with your uploaded image path
      description:
        "A refreshing smoothie bowl topped with fresh berries, granola, and coconut flakes.",
    },
    {
      title: "Grilled Chicken Salad",
      image:
        "https://www.downshiftology.com/wp-content/uploads/2022/08/Chicken-Salad-1.jpg", // Replace with your uploaded image path
      description:
        "A light and healthy salad with grilled chicken, mixed greens, and vinaigrette.",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {recipeData.map((recipe, index) => (
        <RecipeCard key={index} recipeData={recipe} />
      ))}
    </div>
  );
}

export default Nutrition;

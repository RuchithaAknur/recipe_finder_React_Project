import React, { useState, useEffect } from "react";
import { fetchRecipes } from "../utils/api";
import RecipeCard from "../components/RecipeCard";
import Loader from "../components/Loader";
import "./Home.css";
import RecipeModal from "../components/RecipeModal";
import SearchBar from "../components/SearchBar";

const Home = ({ resetHome }) => {
  const [chickenRecipes, setChickenRecipes] = useState([]);
  const [soupRecipes, setSoupRecipes] = useState([]);
  const [exploreAll, setExploreAll] = useState([]);
  const [visibleCount, setVisibleCount] = useState(15);
  const [loading, setLoading] = useState(true);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
 


  const [searchQuery, setSearchQuery] = useState("");
  const [recipes, setRecipes] = useState([]);


  // Reset Home when resetHome changes
  useEffect(() => {
    setSearchQuery("");
    setRecipes([]);
  }, [resetHome]);

  // Initial Data Load
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      const chicken = await fetchRecipes("chicken");
      setChickenRecipes(chicken.slice(0, 6));

      const soup = await fetchRecipes("soup");
      setSoupRecipes(soup.slice(0, 6));

      

      const all = await fetchRecipes("a");
      setExploreAll(all);

      setLoading(false);
    };

    fetchData();
  }, []);

  // Search Function
  const handleSearch = async (query) => {
    setSearchQuery(query);

    if (query.trim() === "") return;

    setLoading(true);
    const results = await fetchRecipes(query);
    setRecipes(results);
    setLoading(false);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setRecipes([]);
  };

  

  const showMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  if (loading) return <Loader />;

  return (
    <div className="home-container">
      <SearchBar onSearch={handleSearch} onClear={clearSearch} />

      {/* SEARCH RESULTS */}
      {searchQuery ? (
        <div className="section">
          <h2>Search Results for "{searchQuery}"</h2>

          {recipes.length > 0 ? (
            <div className="recipe-grid">
              {recipes.map((r) => (
                <RecipeCard
                  key={r.idMeal}
                  recipe={r}
                  onClick={() => setSelectedRecipe(r)}
                />
              ))}
            </div>
          ) : (
            <p>No Recipes found for "{searchQuery}"</p>
          )}
        </div>
      ) : (
        <>
          {/* CHICKEN SECTION */}
          <div className="section">
            <h2>Chicken Recipes</h2>
            <div className="recipe-grid">
              {chickenRecipes.map((r) => (
                <RecipeCard
                  key={r.idMeal}
                  recipe={r}
                  onClick={() => setSelectedRecipe(r)}
                 
                />
              ))}
            </div>
          </div>

          {/* SOUP SECTION */}
          <div className="section">
            <h2>Soup Recipes</h2>
            <div className="recipe-grid">
              {soupRecipes.map((r) => (
                <RecipeCard
                  key={r.idMeal}
                  recipe={r}
                  onClick={() => setSelectedRecipe(r)}
                />
              ))}
            </div>
          </div>

          {/* EXPLORE SECTION */}
          <div className="section">
            <h2>Explore All Recipes</h2>
            <div className="recipe-grid">
              {exploreAll.slice(0, visibleCount).map((r) => (
                <RecipeCard
                  key={r.idMeal}
                  recipe={r}
                  onClick={() => setSelectedRecipe(r)}
                />
              ))}
            </div>

            {visibleCount < exploreAll.length && (
              <button className="load-more" onClick={showMore}>
                Show More
              </button>
            )}
          </div>
        </>
      )}

      {/* MODAL */}
      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  );
};

export default Home;
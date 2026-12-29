
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryFilter from "./components/CategoryFilter";
import CafeSection from "./components/CafeSection";
import Footer from "./components/Footer";

function App() {
  const [activeCategory, setActiveCategory] = useState("All Cafés");
  const [searchQuery, setSearchQuery] = useState("");

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("caffio-theme") === "dark";
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("caffio-favorites")) || [];
    } catch {
      return [];
    }
  });

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("caffio-recent")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "caffio-favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(
      "caffio-recent",
      JSON.stringify(recentlyViewed)
    );
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem(
      "caffio-theme",
      darkMode ? "dark" : "light"
    );

    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((current) => !current);
  };

  const toggleFavorite = (cafeId) => {
    setFavorites((current) =>
      current.includes(cafeId)
        ? current.filter((id) => id !== cafeId)
        : [...current, cafeId]
    );
  };

  const handleViewCafe = (cafeId) => {
    setRecentlyViewed((current) => [
      cafeId,
      ...current.filter((id) => id !== cafeId)
    ].slice(0, 4));
  };

  const clearRecentlyViewed = () => {
    setRecentlyViewed([]);
  };

  return (
    <main className={darkMode ? "dark" : ""}>
      <Navbar
        favoritesCount={favorites.length}
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
      />

      <Hero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        darkMode={darkMode}
      />

      <CategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        darkMode={darkMode}
      />

      <CafeSection
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        recentlyViewed={recentlyViewed}
        onViewCafe={handleViewCafe}
        onClearRecentlyViewed={clearRecentlyViewed}
        darkMode={darkMode}
      />

     <Footer darkMode={darkMode} />
    </main>
  );
}

export default App;

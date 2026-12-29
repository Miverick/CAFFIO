
import { useState } from "react";
import CafeCard from "./CafeCard";
import CafeMap from "./CafeMap";
import cafes from "../data/cafes";

import {
  Heart,
  Coffee,
  SlidersHorizontal,
  X,
  ArrowUpDown,
  Wifi,
  Plug,
  Car,
  Armchair,
  BookOpen,
  Sparkles,
  Clock,
  Trash2,
  Map,
  List
} from "lucide-react";

function CafeSection({
  activeCategory,
  searchQuery,
  favorites,
  onToggleFavorite,
  recentlyViewed = [],
  onViewCafe,
  onClearRecentlyViewed,
  darkMode = false
}) {
  const [selectedBudget, setSelectedBudget] = useState("All");
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [selectedAtmosphere, setSelectedAtmosphere] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState("grid");

  const search = searchQuery.trim().toLowerCase();

  const pageBg = darkMode ? "bg-[#1c1714]" : "bg-[#faf8f4]";
  const sectionBg = darkMode ? "bg-[#29211c]" : "bg-white";
  const favoritesBg = darkMode ? "bg-[#241c17]" : "bg-[#f5f0e9]";
  const surface = darkMode ? "bg-[#29211c]" : "bg-white";
  const softSurface = darkMode ? "bg-[#352a23]" : "bg-[#f2ede6]";
  const primaryText = darkMode ? "text-[#f3e9df]" : "text-[#35251e]";
  const secondaryText = darkMode ? "text-[#b9a99b]" : "text-[#81766c]";
  const mutedText = darkMode ? "text-[#a99584]" : "text-[#91867c]";
  const accentText = darkMode ? "text-[#c49a76]" : "text-[#a47d5e]";
  const borderColor = darkMode ? "border-[#46372d]" : "border-[#eee5da]";
  const controlBorder = darkMode ? "border-[#594536]" : "border-[#e5d9cd]";
  const controlText = darkMode ? "text-[#e6d6c7]" : "text-[#66564a]";

  const toggleAmenity = (amenity) => {
    setSelectedAmenities((current) =>
      current.includes(amenity)
        ? current.filter((item) => item !== amenity)
        : [...current, amenity]
    );
  };

  const clearFilters = () => {
    setSelectedBudget("All");
    setSelectedAmenities([]);
    setSelectedAtmosphere("All");
    setSortBy("default");
  };

  const filteredCafes = cafes.filter((cafe) => {
    const matchesCategory =
      activeCategory === "All Cafés" ||
      cafe.category === activeCategory;

    const matchesSearch =
      cafe.name.toLowerCase().includes(search) ||
      cafe.location.toLowerCase().includes(search) ||
      cafe.category.toLowerCase().includes(search) ||
      cafe.description.toLowerCase().includes(search);

    const matchesBudget =
      selectedBudget === "All" ||
      cafe.budget === selectedBudget;

    const matchesAmenities =
      selectedAmenities.every((amenity) =>
        cafe.amenities?.includes(amenity)
      );

    const matchesAtmosphere =
      selectedAtmosphere === "All" ||
      cafe.atmosphere?.includes(selectedAtmosphere);

    return (
      matchesCategory &&
      matchesSearch &&
      matchesBudget &&
      matchesAmenities &&
      matchesAtmosphere
    );
  });

  const sortedCafes = [...filteredCafes].sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  const favoriteCafes = cafes.filter((cafe) =>
    favorites.includes(cafe.id)
  );

  const recentlyViewedCafes = recentlyViewed
    .map((id) => cafes.find((cafe) => cafe.id === id))
    .filter(Boolean);

  const activeFilterCount =
    (selectedBudget !== "All" ? 1 : 0) +
    selectedAmenities.length +
    (selectedAtmosphere !== "All" ? 1 : 0);

  const amenityOptions = [
    { name: "Wi-Fi", icon: Wifi },
    { name: "Power Outlets", icon: Plug },
    { name: "Parking", icon: Car }
  ];

  const atmosphereOptions = [
    { name: "Cozy", icon: Armchair },
    { name: "Minimalist", icon: Sparkles },
    { name: "Study Friendly", icon: BookOpen }
  ];

  const handleClearHistory = () => {
    const confirmed = window.confirm(
      "Are you sure you want to clear your recently viewed cafés?"
    );

    if (confirmed) {
      onClearRecentlyViewed?.();
    }
  };

  const cardProps = {
    onToggleFavorite,
    onViewCafe,
    darkMode
  };

  const cardGrid =
    "grid min-w-0 grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className="w-full min-w-0 overflow-x-clip">
      {/* EXPLORE */}
      <section
        id="explore"
        className={`scroll-mt-24 w-full min-w-0 px-5 py-16 transition-colors duration-300 sm:px-6 md:py-20 ${pageBg}`}
      >
        <div className="mx-auto w-full min-w-0 max-w-7xl">
          <div className="mb-8 min-w-0">
            <p className={`mb-3 text-[10px] font-semibold tracking-[0.2em] ${accentText}`}>
              HANDPICKED FOR YOU
            </p>

            <h2 className={`text-3xl font-semibold sm:text-4xl ${primaryText}`}>
              Discover great cafés.
            </h2>

            <p className={`mt-3 text-sm ${secondaryText}`}>
              Explore coffee spots worth adding to your list.
            </p>
          </div>

          {/* FILTER TOOLBAR */}
          <div className="mb-7 flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`inline-flex w-fit max-w-full items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition ${
                showFilters || activeFilterCount > 0
                  ? "border-[#76533d] bg-[#76533d] text-white"
                  : `${controlBorder} ${surface} ${controlText} hover:border-[#a47d5e]`
              }`}
            >
              <SlidersHorizontal size={16} />
              Advanced Filters
              {activeFilterCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[#76533d]">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto">
              <ArrowUpDown size={15} className={accentText} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`min-w-0 max-w-full rounded-full border ${controlBorder} ${surface} px-4 py-3 text-sm ${controlText} outline-none focus:border-[#a47d5e]`}
                aria-label="Sort cafés"
              >
                <option value="default">Default order</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name A–Z</option>
              </select>
            </div>
          </div>

          {/* FILTER PANEL */}
          {showFilters && (
            <div className={`mb-8 w-full min-w-0 rounded-2xl border ${borderColor} ${surface} p-5 shadow-sm sm:p-7`}>
              <div className="mb-7 flex min-w-0 items-center justify-between gap-3">
                <h3 className={`text-lg font-semibold ${primaryText}`}>
                  Refine your search
                </h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className={`shrink-0 rounded-full p-2 transition hover:opacity-70 ${secondaryText}`}
                  aria-label="Close filters"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mb-7 min-w-0">
                <h4 className={`mb-3 text-sm font-semibold ${primaryText}`}>
                  Budget
                </h4>
                <div className="flex flex-wrap gap-2">
                  {["All", "₱", "₱₱", "₱₱₱"].map((budget) => (
                    <button
                      key={budget}
                      onClick={() => setSelectedBudget(budget)}
                      className={`rounded-full border px-5 py-2.5 text-sm transition ${
                        selectedBudget === budget
                          ? "border-[#76533d] bg-[#76533d] text-white"
                          : `${controlBorder} ${controlText} hover:border-[#a47d5e]`
                      }`}
                    >
                      {budget === "All" ? "Any Budget" : budget}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-7 min-w-0">
                <h4 className={`mb-3 text-sm font-semibold ${primaryText}`}>
                  Amenities
                </h4>
                <div className="flex flex-wrap gap-2">
                  {amenityOptions.map(({ name, icon: Icon }) => {
                    const isSelected = selectedAmenities.includes(name);

                    return (
                      <button
                        key={name}
                        onClick={() => toggleAmenity(name)}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition ${
                          isSelected
                            ? "border-[#76533d] bg-[#76533d] text-white"
                            : `${controlBorder} ${controlText} hover:border-[#a47d5e]`
                        }`}
                      >
                        <Icon size={15} />
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="min-w-0">
                <h4 className={`mb-3 text-sm font-semibold ${primaryText}`}>
                  Atmosphere
                </h4>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedAtmosphere("All")}
                    className={`rounded-full border px-4 py-2.5 text-sm transition ${
                      selectedAtmosphere === "All"
                        ? "border-[#76533d] bg-[#76533d] text-white"
                        : `${controlBorder} ${controlText} hover:border-[#a47d5e]`
                    }`}
                  >
                    Any Atmosphere
                  </button>

                  {atmosphereOptions.map(({ name, icon: Icon }) => (
                    <button
                      key={name}
                      onClick={() => setSelectedAtmosphere(name)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition ${
                        selectedAtmosphere === name
                          ? "border-[#76533d] bg-[#76533d] text-white"
                          : `${controlBorder} ${controlText} hover:border-[#a47d5e]`
                      }`}
                    >
                      <Icon size={15} />
                      {name}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`mt-7 flex justify-end border-t ${borderColor} pt-5`}>
                <button
                  onClick={clearFilters}
                  className={`inline-flex items-center gap-2 text-sm font-semibold transition hover:opacity-70 ${accentText}`}
                >
                  <X size={15} />
                  Clear Filters
                </button>
              </div>
            </div>
          )}

          {/* MAP / GRID VIEW SWITCH */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <p className={`text-xs ${mutedText}`}>
              {sortedCafes.length} cafés found
            </p>

            <div className={`flex items-center rounded-full border ${controlBorder} ${surface} p-1`}>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm transition ${
                  viewMode === "grid"
                    ? "bg-[#76533d] text-white"
                    : controlText
                }`}
              >
                <List size={16} />
                List
              </button>

              <button
                type="button"
                onClick={() => setViewMode("map")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm transition ${
                  viewMode === "map"
                    ? "bg-[#76533d] text-white"
                    : controlText
                }`}
              >
                <Map size={16} />
                Map
              </button>
            </div>
          </div>

          {activeFilterCount > 0 && (
            <div className="mb-6 flex justify-end">
              <button
                onClick={clearFilters}
                className={`text-xs font-medium hover:opacity-70 ${accentText}`}
              >
                Reset filters
              </button>
            </div>
          )}

          {/* MAP VIEW */}
          {viewMode === "map" && (
            <div className="min-w-0">
              <CafeMap cafes={sortedCafes} />

              <p className={`mt-3 text-xs ${mutedText}`}>
                Demo café coordinates are approximate and are not verified business addresses.
              </p>
            </div>
          )}

          {/* GRID VIEW */}
          {viewMode === "grid" && (
            sortedCafes.length > 0 ? (
              <div className={cardGrid}>
                {sortedCafes.map((cafe) => (
                  <div key={cafe.id} className="min-w-0 max-w-full">
                    <CafeCard
                      cafe={cafe}
                      isFavorite={favorites.includes(cafe.id)}
                      {...cardProps}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className={`w-full min-w-0 rounded-2xl border ${borderColor} ${surface} px-4 py-16 text-center`}>
                <Coffee
                  size={30}
                  strokeWidth={1.4}
                  className={`mx-auto mb-4 ${accentText}`}
                />
                <h3 className={`text-xl font-semibold ${primaryText}`}>
                  No cafés found
                </h3>
                <p className={`mt-2 text-sm ${secondaryText}`}>
                  Try changing your search or filters.
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-5 rounded-full bg-[#76533d] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#5d402f]"
                >
                  Clear Filters
                </button>
              </div>
            )
          )}
        </div>
      </section>

      {/* RECENTLY VIEWED */}
      {recentlyViewedCafes.length > 0 && (
        <section className={`w-full min-w-0 border-t ${borderColor} px-5 py-16 transition-colors duration-300 sm:px-6 md:py-20 ${sectionBg}`}>
          <div className="mx-auto w-full min-w-0 max-w-7xl">
            <div className="mb-10 flex min-w-0 flex-wrap items-end justify-between gap-4">
              <div className="min-w-0">
                <div className={`mb-3 flex items-center gap-2 ${accentText}`}>
                  <Clock size={15} />
                  <p className="text-[10px] font-semibold tracking-[0.2em]">
                    PICK UP WHERE YOU LEFT OFF
                  </p>
                </div>
                <h2 className={`text-3xl font-semibold sm:text-4xl ${primaryText}`}>
                  Recently viewed.
                </h2>
                <p className={`mt-3 text-sm ${secondaryText}`}>
                  Cafés you have recently explored.
                </p>
              </div>

              <button
                type="button"
                onClick={handleClearHistory}
                className={`inline-flex max-w-full items-center gap-2 rounded-full border ${controlBorder} px-4 py-2.5 text-xs font-semibold ${accentText} transition hover:border-[#a45d50] hover:text-[#a45d50]`}
              >
                <Trash2 size={14} />
                Clear History
              </button>
            </div>

            <div className={cardGrid}>
              {recentlyViewedCafes.map((cafe) => (
                <div key={cafe.id} className="min-w-0 max-w-full">
                  <CafeCard
                    cafe={cafe}
                    isFavorite={favorites.includes(cafe.id)}
                    {...cardProps}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAVORITES */}
      <section
        id="favorites"
        className={`w-full min-w-0 scroll-mt-24 border-t ${borderColor} px-5 py-16 transition-colors duration-300 sm:px-6 md:py-20 ${favoritesBg}`}
      >
        <div className="mx-auto w-full min-w-0 max-w-7xl">
          <div className="mb-10 min-w-0">
            <div className={`mb-3 flex items-center gap-2 ${accentText}`}>
              <Heart size={15} />
              <p className="text-[10px] font-semibold tracking-[0.2em]">
                YOUR PERSONAL COLLECTION
              </p>
            </div>

            <div className="flex min-w-0 flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
                <h2 className={`text-3xl font-semibold sm:text-4xl ${primaryText}`}>
                  Your favorites.
                </h2>
                <p className={`mt-3 text-sm ${secondaryText}`}>
                  Keep the coffee spots you love in one place.
                </p>
              </div>
              <span className={`text-xs ${mutedText}`}>
                {favoriteCafes.length} saved
              </span>
            </div>
          </div>

          {favoriteCafes.length > 0 ? (
            <div className={cardGrid}>
              {favoriteCafes.map((cafe) => (
                <div key={cafe.id} className="min-w-0 max-w-full">
                  <CafeCard
                    cafe={cafe}
                    isFavorite={true}
                    {...cardProps}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className={`w-full min-w-0 rounded-2xl border border-dashed ${darkMode ? "border-[#594536] bg-[#29211c]" : "border-[#d9cabb] bg-[#faf8f4]/70"} px-5 py-14 text-center sm:py-16`}>
              <div className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full ${softSurface}`}>
                <Heart
                  size={23}
                  strokeWidth={1.5}
                  className={accentText}
                />
              </div>
              <h3 className={`text-xl font-semibold ${primaryText}`}>
                Nothing saved just yet.
              </h3>
              <p className={`mx-auto mt-2 max-w-sm text-sm leading-6 ${secondaryText}`}>
                Found a café you love? Tap the heart icon on any café card to save it here.
              </p>
              <a
                href="#explore"
                className="mt-6 inline-flex items-center rounded-full bg-[#76533d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5d402f]"
              >
                Explore cafés
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default CafeSection;

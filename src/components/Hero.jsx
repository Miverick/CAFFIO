
import {
  Search,
  MapPin,
  ArrowRight,
  Coffee,
  Star,
  X
} from "lucide-react";

function Hero({
  searchQuery,
  onSearchChange,
  darkMode = false
}) {
  const handleSearch = () => {
    document.getElementById("explore")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const clearSearch = () => {
    onSearchChange("");
  };

  const sectionBg = darkMode ? "bg-[#1c1714]" : "bg-[#faf8f4]";
  const headingColor = darkMode ? "text-[#f3e9df]" : "text-[#35251e]";
  const mutedColor = darkMode ? "text-[#b9a99b]" : "text-[#81766c]";
  const borderColor = darkMode ? "border-[#46372d]" : "border-[#e8dfd4]";
  const surfaceBg = darkMode ? "bg-[#29211c]" : "bg-white";
  const softBg = darkMode ? "bg-[#352a23]" : "bg-[#f3ede6]";
  const accentColor = darkMode ? "text-[#c49a76]" : "text-[#76533d]";

  return (
    <section
      id="home"
      className={`w-full min-w-0 max-w-full overflow-hidden ${sectionBg} px-5 pb-20 pt-12 transition-colors duration-300 sm:px-6 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-24`}
    >
      <div className="mx-auto grid w-full min-w-0 max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">

        <div className="w-full min-w-0">
          <div className={`mb-6 inline-flex max-w-full items-center gap-2 rounded-full border ${borderColor} ${surfaceBg} px-4 py-2`}>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#a47d5e]" />
            <p className={`break-words text-[10px] font-semibold tracking-[0.18em] ${accentColor} sm:text-xs`}>
              YOUR NEXT COFFEE DESTINATION
            </p>
          </div>

          <h1 className={`max-w-xl text-[clamp(2.8rem,7vw,5rem)] font-medium leading-[1.08] tracking-[-0.045em] ${headingColor}`}>
            Find your
            <br />
            perfect cup of
            <br />
            <span className="italic text-[#a47d5e]">
              coffee.
            </span>
          </h1>

          <p className={`mt-6 max-w-md text-sm leading-8 ${mutedColor} sm:text-base`}>
            Discover beautiful cafés, hidden gems, and
            cozy coffee spots worth visiting. Your next
            favorite place is just a search away.
          </p>

          <div className={`mt-9 flex w-full min-w-0 max-w-xl flex-wrap items-center gap-1 rounded-2xl border ${borderColor} ${surfaceBg} p-2 shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 focus-within:border-[#a47d5e] sm:flex-nowrap`}>
            <Search
              size={19}
              className="ml-3 shrink-0 text-[#a47d5e]"
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
              placeholder="Search café or location..."
              aria-label="Search cafés or locations"
              className={`min-w-0 flex-1 bg-transparent px-3 py-3.5 text-sm ${headingColor} outline-none placeholder:text-[#aaa096]`}
            />

            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className={`mr-1 shrink-0 rounded-full p-2 ${mutedColor} transition ${darkMode ? "hover:bg-[#46372d] hover:text-[#f3e9df]" : "hover:bg-[#f3ede6] hover:text-[#35251e]"}`}
              >
                <X size={17} />
              </button>
            )}

            <button
              type="button"
              onClick={handleSearch}
              className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#76533d] px-6 py-3.5 text-sm font-medium text-white transition duration-300 hover:bg-[#5d402f] active:scale-[0.98] sm:w-auto"
            >
              Explore
              <ArrowRight size={16} />
            </button>
          </div>

          <div className={`mt-6 flex min-w-0 items-center gap-2 text-xs ${mutedColor} sm:text-sm`}>
            <MapPin size={15} className="shrink-0 text-[#a47d5e]" />
            <span>Discover your next favorite coffee spot.</span>
          </div>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-2xl lg:mx-0">
          <div className={`relative h-[300px] w-full min-w-0 overflow-hidden rounded-[1.5rem] ${darkMode ? "bg-[#352a23]" : "bg-[#e8dfd4]"} sm:h-[400px] md:h-[470px] lg:h-[540px]`}>
            <img
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1200&q=90"
              alt="Warm and welcoming coffee shop interior"
              className="h-full w-full object-cover transition-transform duration-1000 hover:scale-[1.03]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#35251e]/30 via-transparent to-transparent" />
          </div>

          <div className={`absolute -bottom-6 left-3 right-3 flex max-w-[calc(100%-24px)] items-center gap-3 rounded-2xl border ${borderColor} ${darkMode ? "bg-[#29211c]/95" : "bg-white/95"} p-4 shadow-[0_15px_40px_rgba(0,0,0,0.12)] backdrop-blur-md sm:left-6 sm:right-auto sm:p-5`}>
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${softBg} ${accentColor}`}>
              <Coffee size={23} strokeWidth={1.5} />
            </div>

            <div className="min-w-0">
              <p className={`text-sm font-semibold ${headingColor}`}>
                A place worth discovering
              </p>

              <div className={`mt-1.5 flex flex-wrap items-center gap-1.5 text-xs ${mutedColor}`}>
                <Star
                  size={13}
                  fill="#a47d5e"
                  stroke="#a47d5e"
                />
                <span>Find your next favorite spot</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;


import {
  LayoutGrid,
  Coffee,
  BookOpen,
  Armchair,
  Sparkles,
  Leaf
} from "lucide-react";

const categories = [
  { name: "All Cafés", icon: LayoutGrid },
  { name: "Specialty Coffee", icon: Coffee },
  { name: "Study Friendly", icon: BookOpen },
  { name: "Cozy Places", icon: Armchair },
  { name: "Minimalist", icon: Sparkles },
  { name: "Hidden Gems", icon: Leaf }
];

function CategoryFilter({
  activeCategory,
  onCategoryChange,
  darkMode = false
}) {
  const sectionBg = darkMode ? "bg-[#1c1714]" : "bg-[#faf8f4]";
  const headingColor = darkMode ? "text-[#c49a76]" : "text-[#a47d5e]";

  return (
    <section className={`w-full min-w-0 max-w-full overflow-hidden ${sectionBg} px-4 py-7 transition-colors duration-300 sm:px-6`}>
      <div className="mx-auto w-full min-w-0 max-w-7xl">

        <div className="mb-4">
          <p className={`text-[10px] font-semibold tracking-[0.2em] ${headingColor}`}>
            FIND YOUR ATMOSPHERE
          </p>
        </div>

        <div className="flex w-full min-w-0 max-w-full gap-2.5 overflow-x-auto overflow-y-hidden pb-3 scrollbar-none sm:flex-wrap sm:overflow-x-visible">
          {categories.map((category) => {
            const Icon = category.icon;
            const active = activeCategory === category.name;

            return (
              <button
                key={category.name}
                type="button"
                onClick={() => onCategoryChange(category.name)}
                aria-pressed={active}
                className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border px-4 py-3 text-xs font-medium transition-all duration-300 sm:px-5 sm:text-sm ${
                  active
                    ? darkMode
                      ? "border-[#c49a76] bg-[#c49a76] text-[#1c1714] shadow-md shadow-black/10"
                      : "border-[#76533d] bg-[#76533d] text-white shadow-md shadow-[#76533d]/10"
                    : darkMode
                      ? "border-[#46372d] bg-[#29211c] text-[#c49a76] hover:border-[#a47d5e] hover:bg-[#352a23]"
                      : "border-[#e8dfd4] bg-white/70 text-[#76533d] hover:border-[#a47d5e] hover:bg-[#f2ede6]"
                }`}
              >
                <Icon size={16} strokeWidth={1.7} />
                {category.name}
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default CategoryFilter;

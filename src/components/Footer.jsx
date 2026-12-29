
import {
  Coffee,
  Camera,
  Globe,
  Heart
} from "lucide-react";

function Footer({ darkMode = false }) {
  return (
    <footer
      className={`border-t px-5 pb-8 pt-16 transition-colors duration-300 sm:px-6 sm:pt-20 ${
        darkMode
          ? "border-[#46372d] bg-[#17120f] text-[#f3e9df]"
          : "border-[#eee5da] bg-[#35251e] text-[#faf8f4]"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <div
          className={`grid gap-12 border-b pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr] lg:gap-20 ${
            darkMode ? "border-[#46372d]" : "border-[#665247]"
          }`}
        >
          <div>
            <a
              href="#home"
              className="group inline-flex items-center gap-3 text-2xl font-semibold tracking-tight"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#76533d] text-white transition duration-300 group-hover:rotate-[-6deg]">
                <Coffee size={23} strokeWidth={1.7} />
              </span>

              <span>
                CAFFIO<span className="text-[#c49b78]">.</span>
              </span>
            </a>

            <p className={`mt-6 max-w-sm text-sm leading-8 ${
              darkMode ? "text-[#b9a99b]" : "text-[#c4b6aa]"
            }`}>
              A little guide to finding your next favorite coffee spot.
              Discover beautiful spaces, good coffee, and memorable moments.
            </p>

            <p className="mt-6 text-[10px] font-semibold tracking-[0.2em] text-[#c49b78]">
              YOUR NEXT CUP STARTS HERE.
            </p>
          </div>

          <div>
            <h3 className="mb-6 text-[11px] font-semibold tracking-[0.2em] text-[#c49b78]">
              EXPLORE
            </h3>

            <div className={`flex flex-col gap-4 text-sm ${
              darkMode ? "text-[#b9a99b]" : "text-[#c4b6aa]"
            }`}>
              <a
                href="#home"
                className="w-fit transition hover:translate-x-1 hover:text-white"
              >
                Home
              </a>

              <a
                href="#explore"
                className="w-fit transition hover:translate-x-1 hover:text-white"
              >
                Discover Cafés
              </a>

              <a
                href="#favorites"
                className="w-fit transition hover:translate-x-1 hover:text-white"
              >
                Your Favorites
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-[11px] font-semibold tracking-[0.2em] text-[#c49b78]">
              FOLLOW ALONG
            </h3>

            <p className={`mb-6 max-w-xs text-sm leading-7 ${
              darkMode ? "text-[#b9a99b]" : "text-[#c4b6aa]"
            }`}>
              Stay inspired and keep discovering places worth visiting.
            </p>

            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition hover:border-[#c49b78] hover:bg-[#76533d] hover:text-white ${
                  darkMode
                    ? "border-[#665044] text-[#b9a99b]"
                    : "border-[#806b5d] text-[#c4b6aa]"
                }`}
              >
                <Camera size={18} strokeWidth={1.7} />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition hover:border-[#c49b78] hover:bg-[#76533d] hover:text-white ${
                  darkMode
                    ? "border-[#665044] text-[#b9a99b]"
                    : "border-[#806b5d] text-[#c4b6aa]"
                }`}
              >
                <Globe size={18} strokeWidth={1.7} />
              </a>
            </div>
          </div>
        </div>

        <div className={`flex flex-col items-start justify-between gap-4 pt-7 text-xs sm:flex-row sm:items-center ${
          darkMode ? "text-[#a99584]" : "text-[#b8a99d]"
        }`}>
          <p>© {new Date().getFullYear()} CAFFIO. All rights reserved.</p>

          <p className="flex items-center gap-1.5">
            Crafted with
            <Heart size={13} fill="#c49b78" stroke="#c49b78" />
            for coffee lovers.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

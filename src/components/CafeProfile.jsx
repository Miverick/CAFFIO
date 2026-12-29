
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  MapPin,
  Navigation,
  Globe,
  Phone,
  Clock,
  Coffee,
  ExternalLink,
  RefreshCw,
  Info
} from "lucide-react";

import { lookupCafeDetails } from "../services/cafeLookup";
import CafePhotoGallery from "./CafePhotoGallery";

function CafeProfile({ cafe, onBack }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lookupError, setLookupError] = useState("");

  useEffect(() => {
    if (!cafe?.id) return;

    const controller = new AbortController();

    async function loadDetails() {
      setLoading(true);
      setLookupError("");
      setDetails(null);

      try {
        const result = await lookupCafeDetails(
          cafe,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setDetails(result);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setLookupError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadDetails();

    return () => controller.abort();
  }, [cafe?.id]);

  if (!cafe) return null;

  const hasCoordinates =
    Number.isFinite(cafe.lat) &&
    Number.isFinite(cafe.lng);

  const directionsUrl = hasCoordinates
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        `${cafe.lat},${cafe.lng}`
      )}`
    : null;

  const website = details?.website || cafe.website;
  const phone = details?.phone || cafe.phone;
  const openingHours = details?.openingHours || cafe.openingHours;
  const address = details?.address || cafe.address;
  const description = details?.description;

    const photos = details?.photos?.length
    ? details.photos
    : details?.image
        ? [details.image]
        : [];

    console.log("CAFE:", cafe.name);
    console.log("DETAILS:", details);
    console.log("PHOTOS:", photos);
    console.log("WIKIDATA:", details?.wikidata);
    console.log("IMAGE:", details?.image);
    console.log("PHOTO SOURCE:", details?.source);

  return (
    <section className="min-h-screen bg-[#faf8f4] px-5 py-10 dark:bg-[#1c1714] sm:px-8">
      <div className="mx-auto max-w-5xl">

        <button
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#79543e] transition hover:opacity-70 dark:text-[#d7ad8e]"
        >
          <ArrowLeft size={18} />
          Back to Explore
        </button>

        <div className="overflow-hidden rounded-3xl border border-[#eee5da] bg-white dark:border-[#46372d] dark:bg-[#29211c]">

          {/* Café Photo Gallery */}
          <CafePhotoGallery
            photos={photos}
            cafeName={cafe.name}
          />

          <div className="p-6 sm:p-10">

            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#a47d5e]">
              COFFEE SHOP PROFILE
            </p>

            <h1 className="text-3xl font-semibold text-[#35251e] dark:text-[#f5e9dc] sm:text-4xl">
              {cafe.name}
            </h1>

            <div className="mt-4 flex flex-wrap gap-4 text-sm text-[#81766c] dark:text-[#b9a99b]">
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} />
                {address || "Address not available"}
              </span>

              {Number.isFinite(cafe.distance) && (
                <span className="inline-flex items-center gap-2">
                  <Navigation size={16} />
                  {cafe.distance < 1
                    ? `${Math.round(cafe.distance * 1000)} m away`
                    : `${cafe.distance.toFixed(1)} km away`}
                </span>
              )}
            </div>

            <div className="my-8 border-t border-[#eee5da] dark:border-[#46372d]" />

            <h2 className="mb-5 text-xl font-semibold text-[#35251e] dark:text-[#f5e9dc]">
              Café Information
            </h2>

            {loading && (
              <div className="mb-5 flex items-center gap-2 text-sm text-[#79543e] dark:text-[#d7ad8e]">
                <RefreshCw size={16} className="animate-spin" />
                Looking up café information...
              </div>
            )}

            {lookupError && (
              <div className="mb-5 flex items-start gap-2 rounded-xl bg-[#f5eee7] p-3 text-sm text-[#79543e] dark:bg-[#403229] dark:text-[#d7ad8e]">
                <Info size={17} className="mt-0.5 shrink-0" />
                <p>
                  Additional information is currently unavailable.
                  Basic café information is still displayed below.
                </p>
              </div>
            )}

            {description && (
              <div className="mb-6">
                <h3 className="mb-2 font-semibold text-[#35251e] dark:text-[#f5e9dc]">
                  About this café
                </h3>

                <p className="text-sm leading-7 text-[#81766c] dark:text-[#b9a99b]">
                  {description}
                </p>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">

              <div className="flex items-start gap-3">
                <Coffee className="mt-1 text-[#a47d5e]" size={20} />
                <div>
                  <p className="font-semibold text-[#35251e] dark:text-[#f5e9dc]">
                    Category
                  </p>
                  <p className="mt-1 text-sm text-[#81766c] dark:text-[#b9a99b]">
                    {details?.cuisine || cafe.category || "Not available"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-1 text-[#a47d5e]" size={20} />
                <div>
                  <p className="font-semibold text-[#35251e] dark:text-[#f5e9dc]">
                    Opening Hours
                  </p>
                  <p className="mt-1 text-sm text-[#81766c] dark:text-[#b9a99b]">
                    {openingHours || "Not available"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 text-[#a47d5e]" size={20} />
                <div>
                  <p className="font-semibold text-[#35251e] dark:text-[#f5e9dc]">
                    Contact
                  </p>

                  {phone ? (
                    <a
                      href={`tel:${phone}`}
                      className="mt-1 block text-sm text-[#79543e] underline dark:text-[#d7ad8e]"
                    >
                      {phone}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-[#81766c] dark:text-[#b9a99b]">
                      Not available
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="mt-1 text-[#a47d5e]" size={20} />
                <div>
                  <p className="font-semibold text-[#35251e] dark:text-[#f5e9dc]">
                    Website
                  </p>

                  {website ? (
                    <a
                      href={website}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm text-[#79543e] underline dark:text-[#d7ad8e]"
                    >
                      Visit Website
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-[#81766c] dark:text-[#b9a99b]">
                      Not available
                    </p>
                  )}
                </div>
              </div>

            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {directionsUrl && (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#79543e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#62432f]"
                >
                  <Navigation size={17} />
                  Get Directions
                </a>
              )}
            </div>

          </div>
        </div>

        <p className="mt-5 text-xs text-[#91867c] dark:text-[#a99584]">
          Basic information is sourced from OpenStreetMap.
          Information may be incomplete or outdated.
        </p>

      </div>
    </section>
  );
}

export default CafeProfile;

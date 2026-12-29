
import { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  CircleMarker,
  useMap
} from "react-leaflet";
import L from "leaflet";
import {
  Coffee,
  MapPin,
  Navigation,
  RefreshCw,
  AlertCircle
} from "lucide-react";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import CafeProfile from "./CafeProfile";

const SEARCH_RADIUS = 10000;

const cafeIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const OVERPASS_SERVERS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter"
];

function LocationController({ location, selectedCafe }) {
  const map = useMap();

  useEffect(() => {
    if (selectedCafe) {
      map.flyTo(
        [selectedCafe.lat, selectedCafe.lng],
        17,
        { animate: true, duration: 1 }
      );
    } else if (location) {
      map.flyTo(
        [location.lat, location.lng],
        15,
        { animate: true, duration: 1 }
      );
    }
  }, [location, selectedCafe, map]);

  return null;
}

function CafeMap() {
  const [userLocation, setUserLocation] = useState(null);
  const [nearbyCafes, setNearbyCafes] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const [selectedCafe, setSelectedCafe] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  const watchIdRef = useRef(null);
  const lastSearchLocationRef = useRef(null);
  const searchControllerRef = useRef(null);

  const getDistance = (lat1, lon1, lat2, lon2) => {
    const earthRadius = 6371;
    const toRad = value => value * Math.PI / 180;

    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2;

    return earthRadius * 2 *
      Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const formatDistance = distance =>
    distance < 1
      ? `${Math.round(distance * 1000)} m away`
      : `${distance.toFixed(1)} km away`;

  const handleOpenProfile = cafe => {
    setSelectedCafe(cafe);
    setShowProfile(true);
  };

  const handleBackToMap = () => {
    setShowProfile(false);
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError("Your browser does not support location services.");
      return;
    }

    setError("");
    setSearchMessage("");
    setLocationLoading(true);
    setNearbyCafes([]);
    setSelectedCafe(null);
    setShowProfile(false);
    lastSearchLocationRef.current = null;

    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      position => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setLocationLoading(false);
      },
      locationError => {
        setLocationLoading(false);

        if (locationError.code === 1) {
          setError("Location permission denied. Please allow location access.");
        } else if (locationError.code === 2) {
          setError("Your location is unavailable. Please try again.");
        } else if (locationError.code === 3) {
          setError("Location request timed out. Please try again.");
        } else {
          setError("Unable to get your location.");
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 15000
      }
    );
  };

  const searchNearbyCafes = async location => {
    searchControllerRef.current?.abort();

    const controller = new AbortController();
    searchControllerRef.current = controller;

    setSearchLoading(true);
    setError("");
    setSearchMessage("Searching OpenStreetMap listings...");

    const { lat, lng } = location;

    const query = `
      [out:json][timeout:35];
      (
        nwr["amenity"="cafe"](around:${SEARCH_RADIUS},${lat},${lng});
        nwr["shop"="coffee"](around:${SEARCH_RADIUS},${lat},${lng});
      );
      out center tags;
    `;

    let successful = false;

    try {
      for (const server of OVERPASS_SERVERS) {
        if (controller.signal.aborted) return;

        try {
          const response = await fetch(server, {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({ data: query }),
            signal: controller.signal
          });

          if (!response.ok) {
            throw new Error("Server unavailable");
          }

          const data = await response.json();

          if (data.remark) {
            throw new Error(data.remark);
          }

          const seen = new Set();

          const results = (data.elements || [])
            .map(item => {
              const coordinates = item.center || item;

              if (
                typeof coordinates.lat !== "number" ||
                typeof coordinates.lon !== "number"
              ) {
                return null;
              }

              const distance = getDistance(
                lat,
                lng,
                coordinates.lat,
                coordinates.lon
              );

              const name =
                item.tags?.name?.trim() || "Unnamed coffee place";

              const category =
                item.tags?.amenity === "cafe"
                  ? "Coffee Shop"
                  : "Coffee Store";

              // Avoid duplicate records with the same name
              // at almost identical coordinates.
              const duplicateKey = [
                name.toLowerCase(),
                coordinates.lat.toFixed(4),
                coordinates.lon.toFixed(4)
              ].join("-");

              if (seen.has(duplicateKey)) {
                return null;
              }

              seen.add(duplicateKey);

              return {
                id: `${item.type}-${item.id}`,
                name,
                lat: coordinates.lat,
                lng: coordinates.lon,
                distance,
                category,
                address: [
                  item.tags?.["addr:housenumber"],
                  item.tags?.["addr:street"],
                  item.tags?.["addr:city"]
                ].filter(Boolean).join(", "),
                website: item.tags?.website || "",
                phone: item.tags?.phone || "",
                openingHours: item.tags?.opening_hours || ""
              };
            })
            .filter(Boolean)
            .sort((a, b) => a.distance - b.distance);

          if (controller.signal.aborted) return;

          setNearbyCafes(results);

          setSearchMessage(
            results.length
              ? `Found ${results.length} mapped coffee places within 10 km.`
              : "No mapped coffee places found within 10 km."
          );

          successful = true;
          break;

        } catch (serverError) {
          if (serverError.name === "AbortError") return;
        }
      }

      if (!successful && !controller.signal.aborted) {
        setError(
          "Coffee shop search is temporarily unavailable. Please try again."
        );
        setSearchMessage("");
      }

    } finally {
      if (!controller.signal.aborted) {
        setSearchLoading(false);
      }
    }
  };

  useEffect(() => {
    if (!userLocation) return;

    const previous = lastSearchLocationRef.current;

    if (previous) {
      const moved = getDistance(
        previous.lat,
        previous.lng,
        userLocation.lat,
        userLocation.lng
      );

      if (moved < 0.3) return;
    }

    lastSearchLocationRef.current = userLocation;
    searchNearbyCafes(userLocation);

  }, [userLocation]);

  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }

      searchControllerRef.current?.abort();
    };
  }, []);

  const handleRetry = () => {
    if (userLocation) {
      lastSearchLocationRef.current = null;
      searchNearbyCafes(userLocation);
    }
  };

  if (showProfile && selectedCafe) {
    return (
      <CafeProfile
        cafe={selectedCafe}
        onBack={handleBackToMap}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-[#35251e] dark:text-[#f5e9dc]">
            Find Coffee Shops Near You
          </h3>
          <p className="mt-1 text-sm text-[#8b7768] dark:text-[#c2ad9d]">
            Discover actual mapped coffee shops around your location.
          </p>
        </div>

        <button
          type="button"
          onClick={handleUseLocation}
          disabled={locationLoading}
          className="flex items-center gap-2 rounded-xl bg-[#79543e] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#62432f] disabled:opacity-60"
        >
          <Navigation size={16} />
          {locationLoading
            ? "Getting Location..."
            : userLocation
              ? "Refresh My Location"
              : "Use My Location"}
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/30 dark:text-red-300">
          <AlertCircle size={17} className="mt-0.5 shrink-0"/>
          <span>{error}</span>
        </div>
      )}

      {userLocation && (
        <div className="rounded-xl bg-[#f5eee7] p-3 text-sm text-[#62432f] dark:bg-[#403229] dark:text-[#f5e9dc]">
          <p className="font-medium">
            {searchLoading ? "Searching nearby coffee shops..." : searchMessage}
          </p>
          <p className="mt-1 text-xs opacity-75">
            Searching within 10 km. Location updates while this map is open.
            Listings refresh after approximately 300 meters of movement.
          </p>
        </div>
      )}

      <div className="w-full overflow-hidden rounded-2xl border border-[#e9dfd3] dark:border-[#514238]">
        <MapContainer
          center={[14.5995, 120.9842]}
          zoom={11}
          scrollWheelZoom={true}
          className="z-0 h-[450px] w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <LocationController
            location={userLocation}
            selectedCafe={selectedCafe}
          />

          {userLocation && (
            <CircleMarker
              center={[userLocation.lat, userLocation.lng]}
              radius={9}
              pathOptions={{
                color: "#ffffff",
                weight: 3,
                fillColor: "#2878e8",
                fillOpacity: 1
              }}
            >
              <Popup>You are here</Popup>
            </CircleMarker>
          )}

          {nearbyCafes.map(cafe => (
            <Marker
              key={cafe.id}
              position={[cafe.lat, cafe.lng]}
              icon={cafeIcon}
              eventHandlers={{
                click: () => handleOpenProfile(cafe)
              }}
            >
              <Popup>
                <div className="min-w-[170px]">
                  <h3 className="font-semibold text-[#35251e]">
                    {cafe.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    {cafe.address || cafe.category}
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    {formatDistance(cafe.distance)}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {userLocation && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-[#35251e] dark:text-[#f5e9dc]">
                Nearby Coffee Shops
              </h3>
              <p className="mt-1 text-sm text-[#8b7768] dark:text-[#c2ad9d]">
                {nearbyCafes.length} places found · Sorted by distance
              </p>
            </div>

            {searchLoading && (
              <RefreshCw
                size={18}
                className="animate-spin text-[#79543e]"
              />
            )}
          </div>

          {searchLoading && nearbyCafes.length === 0 ? (
            <div className="rounded-2xl border border-[#e9dfd3] p-8 text-center dark:border-[#514238]">
              <Coffee className="mx-auto mb-3 text-[#79543e]" size={28}/>
              <p className="font-medium text-[#35251e] dark:text-[#f5e9dc]">
                Finding coffee shops near you...
              </p>
            </div>
          ) : nearbyCafes.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {nearbyCafes.map((cafe, index) => (
                <button
                  type="button"
                  key={cafe.id}
                  onClick={() => handleOpenProfile(cafe)}
                  className="flex w-full items-center gap-3 rounded-2xl border border-[#e9dfd3] p-4 text-left transition hover:border-[#79543e] hover:bg-[#f5eee7] dark:border-[#514238] dark:hover:bg-[#403229]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f5eee7] text-[#79543e] dark:bg-[#403229]">
                    <Coffee size={21}/>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-[#35251e] dark:text-[#f5e9dc]">
                      {index + 1}. {cafe.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-[#8b7768] dark:text-[#c2ad9d]">
                      {cafe.address || cafe.category}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#79543e] dark:text-[#d7ad8e]">
                      {formatDistance(cafe.distance)}
                    </p>
                  </div>

                  <MapPin size={18} className="shrink-0 text-[#79543e]"/>
                </button>
              ))}
            </div>
          ) : !searchLoading && !error ? (
            <div className="rounded-2xl border border-[#e9dfd3] p-8 text-center dark:border-[#514238]">
              <Coffee className="mx-auto mb-3 text-[#79543e]" size={28}/>
              <p className="font-medium text-[#35251e] dark:text-[#f5e9dc]">
                No coffee shops found
              </p>
              <p className="mt-1 text-sm text-[#8b7768]">
                No coffee shops are available in the map data within 10 km.
              </p>
            </div>
          ) : null}

          {error && (
            <button
              type="button"
              onClick={handleRetry}
              disabled={searchLoading}
              className="inline-flex items-center gap-2 rounded-xl border border-[#79543e] px-4 py-2.5 text-sm font-medium text-[#79543e] disabled:opacity-50"
            >
              <RefreshCw size={15}/>
              Try Again
            </button>
          )}
        </section>
      )}

      <p className="text-xs text-[#8b7768] dark:text-[#c2ad9d]">
        Map data © OpenStreetMap contributors. Listings depend on community-maintained data and may not include every business.
      </p>
    </div>
  );
}

export default CafeMap;

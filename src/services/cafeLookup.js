
const OVERPASS_SERVERS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter"
];

const WIKIDATA_API = "https://www.wikidata.org/w/api.php";
const COMMONS_API = "https://commons.wikimedia.org/w/api.php";

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("External lookup unavailable.");
  }

  return response.json();
}

function cleanMetadata(value = "") {
  return String(value)
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

function getMetadataValue(metadata, key) {
  return cleanMetadata(metadata?.[key]?.value || "");
}

// Get file names from an exact Wikimedia Commons reference.
async function getCommonsFileNames(reference, signal) {
  if (!reference) return [];

  const value = reference.trim();

  if (/^Category:/i.test(value)) {
    const params = new URLSearchParams({
      action: "query",
      list: "categorymembers",
      cmtitle: value.startsWith("Category:")
        ? value
        : `Category:${value}`,
      cmtype: "file",
      cmlimit: "10",
      format: "json",
      origin: "*"
    });

    const data = await fetchJson(
      `${COMMONS_API}?${params}`,
      signal
    );

    return (data.query?.categorymembers || [])
      .map(file => file.title.replace(/^File:/i, ""));
  }

  return [
    value.replace(/^File:/i, "")
  ];
}

// Retrieve Wikimedia images with their attribution information.
async function getWikimediaPhotos(
  wikidataId,
  commonsReference,
  signal
) {
  const fileNames = [];

  // Get images linked to the exact Wikidata entity.
  if (wikidataId && /^Q\d+$/.test(wikidataId)) {
    try {
      const params = new URLSearchParams({
        action: "wbgetentities",
        ids: wikidataId,
        props: "claims",
        format: "json",
        origin: "*"
      });

      const data = await fetchJson(
        `${WIKIDATA_API}?${params}`,
        signal
      );

      const claims =
        data.entities?.[wikidataId]?.claims || {};

      const wikidataPhotos = (claims.P18 || [])
        .map(claim => claim.mainsnak?.datavalue?.value)
        .filter(Boolean);

      fileNames.push(...wikidataPhotos);

      const categoryName =
        claims.P373?.[0]?.mainsnak?.datavalue?.value;

      if (categoryName) {
        const categoryPhotos = await getCommonsFileNames(
          `Category:${categoryName}`,
          signal
        );

        fileNames.push(...categoryPhotos);
      }
    } catch (error) {
      if (error.name === "AbortError") throw error;
    }
  }

  // Read the exact Wikimedia Commons reference from OSM.
  if (commonsReference) {
    try {
      const referencedPhotos = await getCommonsFileNames(
        commonsReference,
        signal
      );

      fileNames.push(...referencedPhotos);
    } catch (error) {
      if (error.name === "AbortError") throw error;
    }
  }

  const uniqueNames = [...new Set(fileNames)].slice(0, 10);

  if (!uniqueNames.length) return [];

  const params = new URLSearchParams({
    action: "query",
    titles: uniqueNames.map(name => `File:${name}`).join("|"),
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "1200",
    format: "json",
    origin: "*"
  });

  const imageData = await fetchJson(
    `${COMMONS_API}?${params}`,
    signal
  );

  return Object.values(imageData.query?.pages || {})
    .map(page => {
      const info = page.imageinfo?.[0];

      if (!info) return null;

      const metadata = info.extmetadata || {};

      return {
        url: info.thumburl || info.url || "",
        sourcePage: info.descriptionurl || "",
        artist: getMetadataValue(metadata, "Artist"),
        credit: getMetadataValue(metadata, "Credit"),
        license: getMetadataValue(metadata, "LicenseShortName"),
        licenseUrl: getMetadataValue(metadata, "LicenseUrl")
      };
    })
    .filter(photo => photo?.url);
}

/**
 * Retrieves information from the exact OpenStreetMap café record.
 * Supports Wikidata and Wikimedia Commons photo references.
 */
export async function lookupCafeDetails(cafe, signal) {
  if (!cafe?.id) {
    throw new Error("Missing café identifier.");
  }

  const [type, osmId] = cafe.id.split("-");

  if (!["node", "way", "relation"].includes(type) || !osmId) {
    throw new Error("Invalid café identifier.");
  }

  const query = `
    [out:json][timeout:20];
    ${type}(${osmId});
    out tags center;
  `;

  for (const server of OVERPASS_SERVERS) {
    try {
      const response = await fetch(server, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({ data: query }),
        signal
      });

      if (!response.ok) {
        throw new Error("Lookup server unavailable.");
      }

      const data = await response.json();
      const item = data.elements?.[0];

      if (!item) {
        throw new Error("Café record not found.");
      }

      const tags = item.tags || {};
      const wikidataId = tags.wikidata || "";
      const commonsReference = tags.wikimedia_commons || "";

      const photoItems = await getWikimediaPhotos(
        wikidataId,
        commonsReference,
        signal
      );

      // Support direct image URLs from OpenStreetMap.
      if (
        typeof tags.image === "string" &&
        /^https?:\/\//i.test(tags.image)
      ) {
        photoItems.unshift({
          url: tags.image,
          sourcePage: "",
          artist: "",
          credit: "",
          license: "",
          licenseUrl: ""
        });
      }

      // Keep only unique photo URLs.
      const uniquePhotoItems = [
        ...new Map(
          photoItems
            .filter(photo => photo.url)
            .map(photo => [photo.url, photo])
        ).values()
      ];

      const photos = uniquePhotoItems.map(photo => photo.url);

      return {
        description: tags.description || "",
        image: photos[0] || "",
        photos,
        photoAttributions: uniquePhotoItems,
        wikidata: wikidataId,
        wikimediaCommons: commonsReference,
        wikipedia: tags.wikipedia || "",
        website: tags.website || cafe.website || "",
        phone: tags.phone || cafe.phone || "",
        openingHours:
          tags.opening_hours || cafe.openingHours || "",
        cuisine: tags.cuisine || "",
        address: [
          tags["addr:housenumber"],
          tags["addr:street"],
          tags["addr:city"]
        ].filter(Boolean).join(", ") || cafe.address || "",
        source: "OpenStreetMap and Wikimedia Commons"
      };

    } catch (error) {
      if (error.name === "AbortError") {
        throw error;
      }
    }
  }

  throw new Error("Unable to retrieve café details right now.");
}

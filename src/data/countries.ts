import { feature } from "topojson-client";
import { geoArea, geoCentroid, geoDistance, geoMercator, geoPath } from "d3-geo";
import type { Feature, MultiPolygon, Polygon } from "geojson";
import type { GeometryCollection, Topology } from "topojson-specification";
import detailed from "world-atlas/countries-50m.json";
import coarse from "world-atlas/countries-110m.json";

const PICKS: Record<string, string> = {
  Italy: "Italy",
  Japan: "Japan",
  "Bosnia and Herz.": "Bosnia and Herzegovina",
  Croatia: "Croatia",
  Chile: "Chile",
  Norway: "Norway",
  "United Kingdom": "United Kingdom",
  Australia: "Australia",
  Brazil: "Brazil",
  India: "India",
  Greece: "Greece",
  Madagascar: "Madagascar",
  "New Zealand": "New Zealand",
  Iceland: "Iceland",
  Cuba: "Cuba",
  Spain: "Spain",
  France: "France",
  Mexico: "Mexico",
  Egypt: "Egypt",
  Turkey: "Turkey",
  Ireland: "Ireland",
  Portugal: "Portugal",
  Vietnam: "Vietnam",
  Argentina: "Argentina",
  Austria: "Austria",
  Slovenia: "Slovenia",
  Germany: "Germany",
  Sweden: "Sweden",
  "South Korea": "South Korea",
  Ukraine: "Ukraine",
};

const SIZE = 320;
/** Small countries use the detailed map; large ones the coarse map, which keeps the page light. */
const MAX_DETAILED_PATH = 3500;

type CountryFeature = Feature<Polygon | MultiPolygon, { name: string }>;

/** Drops far-off territories (overseas islands) so the silhouette shows the recognisable mainland. */
function mainland(f: CountryFeature): CountryFeature {
  if (f.geometry.type !== "MultiPolygon") return f;
  const polys = f.geometry.coordinates.map((coordinates) => {
    const poly: Feature<Polygon> = {
      type: "Feature",
      properties: {},
      geometry: { type: "Polygon", coordinates },
    };
    return { coordinates, area: geoArea(poly), centroid: geoCentroid(poly) };
  });
  const largest = polys.reduce((a, b) => (b.area > a.area ? b : a));
  const kept = polys.filter(
    (p) => p.area >= largest.area * 0.002 && geoDistance(p.centroid, largest.centroid) < 0.35,
  );
  return { ...f, geometry: { type: "MultiPolygon", coordinates: kept.map((p) => p.coordinates) } };
}

export interface CountryShape {
  name: string;
  path: string;
}

type CountriesTopology = Topology<{ countries: GeometryCollection<{ name: string }> }>;

function load(topo: unknown): Map<string, CountryFeature> {
  const t = topo as CountriesTopology;
  const features = feature(t, t.objects.countries).features as CountryFeature[];
  return new Map(features.filter((f) => f.properties.name in PICKS).map((f) => [f.properties.name, f]));
}

function toPath(f: CountryFeature): string {
  const shape = mainland(f);
  const projection = geoMercator().fitExtent(
    [
      [12, 12],
      [SIZE - 12, SIZE - 12],
    ],
    shape,
  );
  return (geoPath(projection)(shape) ?? "").replace(/\.\d+/g, "");
}

export function getCountryShapes(): CountryShape[] {
  const fine = load(detailed);
  const rough = load(coarse);

  return Object.entries(PICKS)
    .map(([key, name]) => {
      const f = fine.get(key);
      const detailedPath = f ? toPath(f) : "";
      const r = rough.get(key);
      const path =
        detailedPath && detailedPath.length <= MAX_DETAILED_PATH
          ? detailedPath
          : r
            ? toPath(r)
            : detailedPath;
      return { name, path };
    })
    .filter((c) => c.path)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const COUNTRY_VIEWBOX = `0 0 ${SIZE} ${SIZE}`;

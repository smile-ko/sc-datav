/**
 * Định nghĩa kiểu GeoJSON tổng quát
 * Tương thích FeatureCollection, Feature, Geometry
 */
export type GeoJSONGeometryType =
  | "Point"
  | "MultiPoint"
  | "LineString"
  | "MultiLineString"
  | "Polygon"
  | "MultiPolygon"
  | "GeometryCollection";

export interface GeoJSONGeometry {
  type: GeoJSONGeometryType;
  coordinates:
    | number[] // Point
    | number[][] // LineString
    | number[][][] // Polygon
    | number[][][][] // MultiPolygon
    | number[][][][][]; // Tương thích trường hợp lồng nhau của GeometryCollection
}

/**
 * GeoJSON Feature
 */
export interface GeoJSONFeature<
  P = Record<string, unknown>,
  G = GeoJSONGeometry
> {
  type: "Feature";
  geometry: G;
  properties: P;
}

/**
 * GeoJSON FeatureCollection
 */
export interface GeoJSONFeatureCollection<
  P = Record<string, unknown>,
  G = GeoJSONGeometry
> {
  type: "FeatureCollection";
  features: GeoJSONFeature<P, G>[];
}

/**
 * Nếu bạn muốn mô tả cấu trúc dữ liệu cụ thể, có thể mở rộng dựa trên kiểu tổng quát:
 */
export interface CityProperties {
  adcode: number;
  name: string;
  center: [number, number];
  centroid: [number, number];
  childrenNum: number;
  level: string;
  parent: { adcode: number };
  subFeatureIndex: number;
  acroutes: number[];
}

export type CityGeoJSON = GeoJSONFeatureCollection<
  CityProperties,
  { type: "MultiPolygon"; coordinates: number[][][][] }
>;

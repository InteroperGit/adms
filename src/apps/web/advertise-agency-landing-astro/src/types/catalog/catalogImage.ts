export interface CatalogFocalPoint {
  x: number;
  y: number;
}

export interface CatalogImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  source: string;
  projectContext: string;
  publicationPermission: string;
  approved: boolean;
  desktopFocalPoint: CatalogFocalPoint;
  mobileFocalPoint: CatalogFocalPoint;
}

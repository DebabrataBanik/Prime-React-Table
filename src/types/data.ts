export interface DataResponse{
  config: {
    iiif_url: string;
    website_url: string;
  };
  data: ArtworkData[];
  info: {
    license_links: string[];
    license_text: string;
    version: string;
  };
  pagination: {
    current_page: number;
    limit: number;
    next_url: string;
    offset: number;
    total: number;
    total_pages: number;
  }
}

export interface ArtworkData{
  id: number;
  title: string | null;
  place_of_origin: string | null;
  artist_display: string | null;
  date_start: number | null;
  date_end: number | null;
  inscriptions: string | null;
}

export interface ApiDataState{
  data: ArtworkData[];
  totalRecords: number;
  rowsLimit: number;
  offset: number;
}
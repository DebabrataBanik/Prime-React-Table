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
  title: string;
  place_of_origin: string;
  artist_display: string;
  date_start: number;
  date_end: number;
  inscriptions: string | null;
}
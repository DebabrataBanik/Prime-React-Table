import type { DataResponse } from "../types/data";

export async function getArtworks(page: number): Promise<DataResponse>  {

  const res = await fetch(`https://api.artic.edu/api/v1/artworks?page=${page}`)
  if(!res.ok){
    throw new Error(`Error fetching data: ${res.status} ${res.statusText}`);
  }
  return res.json();
}
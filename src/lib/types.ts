export interface Episode {
  id: string;
  title: string;
  description: string;
  duration: string;
  imageId: string;
}

export interface Season {
  id: string;
  seasonNumber: number;
  title: string;
  episodes: Episode[];
}

export type MoodType = "happy" | "sad" | "chill" | "gym" | "study";

export interface SongDto {
  _id: string;
  title: string;
  artistName: string;
  coverUrl?: string;
  audioUrl: string;
  moods: MoodType[];
  genres: string[];
  likes: number;
  plays: number;
}

export interface PlaylistDto {
  _id: string;
  name: string;
  description?: string;
  coverUrl?: string;
  songs: SongDto[] | string[];
}

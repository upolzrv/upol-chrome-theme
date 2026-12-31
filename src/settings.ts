export type SearchEngine = 'google' | 'bing' | 'duckduckgo';
export type WallpaperKind = 'image' | 'video';
export interface Wallpaper { id: string; name: string; kind: WallpaperKind; src: string; builtin?: boolean }
export interface Favourite { id: string; title: string; url: string }
export interface Settings {
  name: string;
  engine: SearchEngine;
  favourites: Favourite[];
  wallpapers: Wallpaper[];
  activeWallpaper: string;
  opacity: number;
  blur: number;
  seconds: boolean;
}

export type Wallpaper = { id: string; name: string; kind: 'image' | 'video'; src: string; builtin?: boolean };
export type Favourite = { id: string; title: string; url: string };
export type Settings = { name: string; engine: 'google' | 'bing' | 'duckduckgo'; favourites: Favourite[]; wallpapers: Wallpaper[]; activeWallpaper: string; opacity: number; blur: number; seconds: boolean };

import type { Settings, Favourite, Wallpaper, SearchEngine } from './settings';

const KEY = 'upolTabReadySettings';
const defaults: Settings = {
  name: 'UPOL',
  engine: 'google',
  favourites: [
    { id: 'yt', title: 'YouTube', url: 'https://youtube.com' },
    { id: 'gh', title: 'GitHub', url: 'https://github.com' },
    { id: 'dc', title: 'Discord', url: 'https://discord.com/app' }
  ],
  wallpapers: [{ id: 'included-dark', name: 'Midnight Minimal', kind: 'image', src: 'wallpapers/default-wallpaper.svg', builtin: true }],
  activeWallpaper: 'included-dark',
  opacity: 12,
  blur: 22,
  seconds: true
};
let settings: Settings = { ...defaults };
const $ = (id: string, _type?: unknown): any => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing required element: #${id}`);
  return element;
};
const save = (): Promise<void> => chrome.storage.local.set({ [KEY]: settings });
const makeId = (): string => crypto.randomUUID();
const safeUrl = (value: string): string => /^https?:\/\//i.test(value.trim()) ? value.trim() : 'https://' + value.trim();

async function init(): Promise<void> {
  const stored = await chrome.storage.local.get(KEY);
  settings = { ...defaults, ...(stored[KEY] as Partial<Settings> | undefined) };
  render(); tick(); window.setInterval(tick, 1000); bind();
}
function tick(): void {
  const date = new Date();
  $('time').textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', ...(settings.seconds ? { second: '2-digit' } : {}), hour12: false }).format(date);
  $('date').textContent = new Intl.DateTimeFormat('en-US', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).format(date);
  $('jp').textContent = new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(date);
}
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);
}
function render(): void {
  document.documentElement.style.setProperty('--alpha', String(settings.opacity / 100));
  document.documentElement.style.setProperty('--blur', settings.blur + 'px');
  $('greeting').textContent = settings.name || 'there';
  $('engineLabel').textContent = settings.engine.toUpperCase();
  $('favourites').innerHTML = settings.favourites.map((fav: Favourite) =>
    '<a class="fav" href="' + escapeHtml(fav.url) + '" title="' + escapeHtml(fav.title) + '"><img src="https://www.google.com/s2/favicons?domain_url=' + encodeURIComponent(fav.url) + '&sz=64"><span>' + escapeHtml(fav.title) + '</span>↗</a>'
  ).join('');
  const wallpaper = settings.wallpapers.find((item: Wallpaper) => item.id === settings.activeWallpaper) ?? settings.wallpapers[0];
  if (wallpaper) {
    const area = $('wallpaper');
    area.style.backgroundImage = wallpaper.kind === 'image' ? 'url("' + wallpaper.src + '")' : 'none';
    area.innerHTML = wallpaper.kind === 'video' ? '<video src="' + wallpaper.src + '" autoplay muted loop playsinline style="width:100%;height:100%;object-fit:cover"></video>' : '';
  }
  renderManage(); renderWallpapers();
}
function openPanel(): void {
  $('settingsLayer').classList.remove('hidden');
  $('nameInput',).value = settings.name;
  $('engine',).value = settings.engine;
  $('opacity', HTMLInputElement).value = String(settings.opacity);
  $('blur', HTMLInputElement).value = String(settings.blur);
  $('seconds', HTMLInputElement).checked = settings.seconds;
  updateOutputs();
}
function updateOutputs(): void {
  $('opacityOut').textContent = $('opacity', HTMLInputElement).value + '%';
  $('blurOut').textContent = $('blur', HTMLInputElement).value + 'px';
}
function renderManage(): void {
  $('manageFavs').innerHTML = settings.favourites.map(fav =>
    '<div class="manage"><span>' + escapeHtml(fav.title) + '</span><button data-remove-fav="' + fav.id + '">REMOVE</button></div>'
  ).join('');
}
function renderWallpapers(): void {
  $('wallGrid').innerHTML = settings.wallpapers.map(wallpaper =>
    '<div class="wallCard ' + (wallpaper.id === settings.activeWallpaper ? 'active' : '') + '" data-wall="' + wallpaper.id + '">' +
    (wallpaper.kind === 'video' ? '<video src="' + wallpaper.src + '" autoplay muted loop playsinline></video>' : '<img src="' + wallpaper.src + '">') +
    '<span>' + escapeHtml(wallpaper.name) + '</span>' + (wallpaper.builtin ? '' : '<button data-remove-wall="' + wallpaper.id + '">×</button>') + '</div>'
  ).join('');
}
function addFavourite(): void {
  const title = $('favName', HTMLInputElement).value.trim();
  const url = $('favUrl', HTMLInputElement).value.trim();
  if (!title || !url) return;
  settings.favourites.push({ id: makeId(), title, url: safeUrl(url) });
  $('favName', HTMLInputElement).value = ''; $('favUrl', HTMLInputElement).value = '';
  render(); void save();
}
async function importWallpapers(files: FileList | File[] | null): Promise<void> {
  if (!files) return;
  for (const file of Array.from(files)) {
    if (!/^(image|video)\//.test(file.type)) continue;
    if (file.size > 100 * 1024 * 1024) { alert(file.name + ' is larger than 100 MB.'); continue; }
    const source = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Could not read file'));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
    const wallpaper: Wallpaper = { id: makeId(), name: file.name, kind: file.type.startsWith('video') ? 'video' : 'image', src: source };
    settings.wallpapers.push(wallpaper); settings.activeWallpaper = wallpaper.id;
  }
  render(); await save();
}
function bind(): void {
  $('openSettings').onclick = $('customize').onclick = $('addFav').onclick = openPanel;
  $('closeSettings').onclick = $('done').onclick = () => $('settingsLayer').classList.add('hidden');
  $('saveFav').onclick = addFavourite;
  $('favUrl', HTMLInputElement).onkeydown = (event: KeyboardEvent) => { if (event.key === 'Enter') addFavourite(); };
  $('search', HTMLFormElement).onsubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const query = $('query', HTMLInputElement).value.trim();
    if (!query) return;
    const bases: Record<SearchEngine, string> = {
      google: 'https://www.google.com/search?q=', bing: 'https://www.bing.com/search?q=', duckduckgo: 'https://duckduckgo.com/?q='
    };
    location.href = bases[settings.engine] + encodeURIComponent(query);
  };
  $('nameInput', HTMLInputElement).oninput = event => { settings.name = (event.target as HTMLInputElement).value; render(); void save(); };
  $('engine', HTMLSelectElement).onchange = event => { settings.engine = (event.target as HTMLSelectElement).value as SearchEngine; render(); void save(); };
  $('opacity', HTMLInputElement).oninput = event => { settings.opacity = Number((event.target as HTMLInputElement).value); updateOutputs(); void save(); };
  $('blur', HTMLInputElement).oninput = event => { settings.blur = Number((event.target as HTMLInputElement).value); updateOutputs(); render(); void save(); };
  $('seconds', HTMLInputElement).onchange = event => { settings.seconds = (event.target as HTMLInputElement).checked; void save(); tick(); };
  const wallpaperInput = $('wallFiles', HTMLInputElement) as HTMLInputElement;
  const dropzone = wallpaperInput.closest<HTMLElement>('.upload');
  wallpaperInput.onchange = event => { void importWallpapers((event.target as HTMLInputElement).files); };
  if (dropzone) {
    ['dragenter', 'dragover'].forEach(type => dropzone.addEventListener(type, event => {
      event.preventDefault();
      event.stopPropagation();
      dropzone.classList.add('dragover');
    }));
    ['dragleave', 'dragend'].forEach(type => dropzone.addEventListener(type, event => {
      event.preventDefault();
      event.stopPropagation();
      const related = (event as DragEvent).relatedTarget as Node | null;
      if (!related || !dropzone.contains(related)) dropzone.classList.remove('dragover');
    }));
    dropzone.addEventListener('drop', event => {
      event.preventDefault();
      event.stopPropagation();
      dropzone.classList.remove('dragover');
      const files = (event as DragEvent).dataTransfer?.files;
      if (files?.length) void importWallpapers(files);
    });
  }
  $('manageFavs').onclick = event => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-remove-fav]');
    if (!button) return;
    settings.favourites = settings.favourites.filter(fav => fav.id !== button.dataset.removeFav);
    render(); void save();
  };
  $('wallGrid').onclick = event => {
    const target = event.target as HTMLElement;
    const remove = target.closest<HTMLButtonElement>('[data-remove-wall]');
    const card = target.closest<HTMLElement>('[data-wall]');
    if (remove) {
      settings.wallpapers = settings.wallpapers.filter(w => w.id !== remove.dataset.removeWall);
      if (settings.activeWallpaper === remove.dataset.removeWall) settings.activeWallpaper = settings.wallpapers[0]?.id ?? '';
      render(); void save();
    } else if (card?.dataset.wall) {
      settings.activeWallpaper = card.dataset.wall; render(); void save();
    }
  };
}
void init();

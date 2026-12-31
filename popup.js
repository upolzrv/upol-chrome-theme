const KEY = 'upolTabReadySettings';
const fileInput = document.getElementById('wallpaperFile');
const statusEl = document.getElementById('status');
const dropzone = document.getElementById('popupDropzone');
const MAX_SIZE = 100 * 1024 * 1024;

async function importWallpaper(file) {
  if (!file) return;
  if (!/^(image|video)\//i.test(file.type)) {
    statusEl.textContent = 'Please drop an image or video file.';
    return;
  }
  if (file.size > MAX_SIZE) {
    statusEl.textContent = 'File is larger than 100 MB. Choose a smaller file.';
    return;
  }
  statusEl.textContent = 'Importing ' + file.name + '…';
  try {
    const src = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Could not read file'));
      reader.onerror = () => reject(reader.error || new Error('Could not read file'));
      reader.readAsDataURL(file);
    });
    const stored = await chrome.storage.local.get(KEY);
    const settings = stored[KEY] || {};
    settings.wallpapers = Array.isArray(settings.wallpapers) ? settings.wallpapers : [];
    const wallpaper = {
      id: crypto.randomUUID(),
      name: file.name,
      kind: file.type.startsWith('video/') ? 'video' : 'image',
      src
    };
    settings.wallpapers.push(wallpaper);
    settings.activeWallpaper = wallpaper.id;
    await chrome.storage.local.set({ [KEY]: settings });
    statusEl.textContent = '✓ ' + file.name + ' is now your New Tab background.';
  } catch (error) {
    statusEl.textContent = 'Could not import this file. Please try again.';
    console.error(error);
  } finally {
    fileInput.value = '';
  }
}

fileInput.addEventListener('change', () => importWallpaper(fileInput.files && fileInput.files[0]));
['dragenter', 'dragover'].forEach(type => dropzone.addEventListener(type, event => {
  event.preventDefault();
  event.stopPropagation();
  dropzone.classList.add('dragover');
}));
['dragleave', 'dragend'].forEach(type => dropzone.addEventListener(type, event => {
  event.preventDefault();
  event.stopPropagation();
  if (!dropzone.contains(event.relatedTarget)) dropzone.classList.remove('dragover');
}));
dropzone.addEventListener('drop', event => {
  event.preventDefault();
  event.stopPropagation();
  dropzone.classList.remove('dragover');
  const files = event.dataTransfer && event.dataTransfer.files;
  if (files && files.length) importWallpaper(files[0]);
});
document.getElementById('settings').addEventListener('click', () => chrome.tabs.create({ url: 'chrome://newtab' }));
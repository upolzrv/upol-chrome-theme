const KEY='upolTabReadySettings';
const fileInput=document.getElementById('wallpaperFile');
const statusEl=document.getElementById('status');
fileInput.addEventListener('change',async()=>{
  const file=fileInput.files&&fileInput.files[0];
  if(!file)return;
  if(!/^(image|video)\//.test(file.type)){statusEl.textContent='Please choose an image or video file.';return;}
  if(file.size>20*1024*1024){statusEl.textContent='File is larger than 20 MB. Choose a smaller file.';return;}
  statusEl.textContent='Importing '+file.name+'…';
  try{
    const src=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>typeof reader.result==='string'?resolve(reader.result):reject(new Error('Could not read file'));reader.onerror=()=>reject(reader.error||new Error('Could not read file'));reader.readAsDataURL(file);});
    const stored=await chrome.storage.local.get(KEY);
    const settings=stored[KEY]||{};
    settings.wallpapers=Array.isArray(settings.wallpapers)?settings.wallpapers:[];
    const wallpaper={id:crypto.randomUUID(),name:file.name,kind:file.type.startsWith('video/')?'video':'image',src};
    settings.wallpapers.push(wallpaper);
    settings.activeWallpaper=wallpaper.id;
    await chrome.storage.local.set({[KEY]:settings});
    statusEl.textContent='✓ '+file.name+' is now your New Tab background.';
    fileInput.value='';
  }catch(error){statusEl.textContent='Could not import this file. Please try again.';console.error(error);}
});
document.getElementById('settings').addEventListener('click',()=>chrome.tabs.create({url:'chrome://newtab'}));
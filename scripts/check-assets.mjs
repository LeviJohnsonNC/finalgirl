import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
const images = [];
function visit(directory) {
  for (const item of readdirSync(directory, { withFileTypes: true })) {
    const file = join(directory, item.name);
    if (item.isDirectory()) visit(file);
    else if (/\.(png|jpe?g|webp)$/i.test(file)) images.push(file);
  }
}
visit('src/assets');
// Collection display faces stay self-hosted and bounded, just like the artwork.
for (const item of readdirSync('src/assets/fonts/collection')) {
  if (!item.endsWith('.woff2')) continue;
  const file = join('src/assets/fonts/collection', item), bytes = readFileSync(file);
  if (bytes.subarray(0,4).toString() !== 'wOF2' || bytes.length > 80 * 1024) throw new Error('Invalid or oversized Collection font: ' + file);
}
if (!images.length) throw new Error('No artwork found. A build with missing artwork is not a release check.');
for (const file of images) {
  const bytes = readFileSync(file);
  const png = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const jpeg = bytes[0] === 255 && bytes[1] === 216;
  const webp = bytes.subarray(0, 4).toString() === 'RIFF' && bytes.subarray(8, 12).toString() === 'WEBP';
  if (bytes.length < 32 || !(png || jpeg || webp)) throw new Error('Invalid or stubbed artwork: ' + file);
  if (file.includes('/casting-thumbnails/') && (!webp || bytes.length > 80 * 1024)) throw new Error('Invalid or oversized casting thumbnail: ' + file);
  if (file.startsWith('src/assets/casting-killers/') && (!webp || bytes.length > 180 * 1024)) throw new Error('Invalid or oversized killer casting portrait: ' + file);
  if (/\/groves\/wrath-[1-5]\.webp$/.test(file) && bytes.length > 120 * 1024) throw new Error('Divine Wrath background exceeds 120KiB: ' + file);
  if (/\/inkanyamba\/wrath-[1-5]\.webp$/.test(file) && bytes.length > 200 * 1024) throw new Error('Photographic Killer Wrath background exceeds 200KiB: ' + file);
  if (/\/bloodlust\/level-(?:[0-9]|10)\.webp$/.test(file) && bytes.length > 160 * 1024) throw new Error('Bloodlust photograph exceeds 160KiB: ' + file);
  if (/\/groves\/site-(?:burial|shrine|holy)\.webp$/.test(file) && bytes.length > 520 * 1024) throw new Error('Sacred-space atlas exceeds 520KiB: ' + file);
  if (file.endsWith('/inkanyamba/heroes.webp') && bytes.length > 620 * 1024) throw new Error('Inkanyamba hero atlas exceeds 620KiB: ' + file);
  if (file.endsWith('/groves/sites.webp') && bytes.length > 750 * 1024) throw new Error('Sacred-space state atlas exceeds 750KiB: ' + file);
  if (file.includes('/play/banners/') && bytes.length > 160 * 1024) throw new Error('Play banner exceeds 160KiB: ' + file);
  if (file.includes('/play/photos/') && bytes.length > 160 * 1024) throw new Error('Play photograph exceeds 160KiB: ' + file);
  if (file.includes('/play/final-girl-health/') && bytes.length > 160 * 1024) throw new Error('Health photograph exceeds 160KiB: ' + file);
  if (file.includes('/collection-scenes/') && bytes.length > 200 * 1024) throw new Error('Collection background exceeds 200KiB: ' + file);
  if (file.includes('/collection-thumbnails/') && bytes.length > 96 * 1024) throw new Error('Collection cover exceeds 96KiB: ' + file);
  if (file.includes('/collection-portraits/') && bytes.length > 30 * 1024) throw new Error('Collection portrait exceeds 30KiB: ' + file);
}
const healthDirectory = 'src/assets/play/final-girl-health';
const healthManifest = JSON.parse(readFileSync(join(healthDirectory, 'manifest.json'), 'utf8'));
const healthPaths = new Set();
for (const entry of healthManifest) {
  const sourceHash = createHash('sha256').update(readFileSync(entry.original)).digest('hex');
  if (sourceHash !== entry.originalSha256) throw new Error('Original portrait changed: ' + entry.name);
  for (const state of ['healthy', 'critical', ...('injured' in entry ? ['injured'] : [])]) {
    const file = join(healthDirectory, `${entry.slug}-${state}.webp`), metadata = entry[state];
    if (!metadata?.source || !/^(?:exec-[a-f0-9-]+|imagegen-[a-f0-9]{64})\.png$/.test(metadata.source)) throw new Error('Missing health-photo provenance: ' + file);
    const bytes = readFileSync(file);
    if (metadata.sha256 !== createHash('sha256').update(bytes).digest('hex')) throw new Error('Health-photo manifest mismatch: ' + file);
    if (Math.max(metadata.width, metadata.height) !== 768 || Math.min(metadata.width, metadata.height) < 500) throw new Error('Invalid health-photo resolution: ' + file);
    if (healthPaths.has(file)) throw new Error('Duplicate health photograph: ' + file);
    healthPaths.add(file);
  }
}
if (images.filter(file => file.startsWith(healthDirectory + '/')).length !== healthPaths.size) throw new Error('Unmapped health photograph');
const posterFontDirectory = 'supabase/functions/_shared/poster-fonts';
const posterFontSource = readFileSync('supabase/functions/_shared/posterDisplayFonts.ts', 'utf8');
const posterFontManifest = JSON.parse(readFileSync(join(posterFontDirectory,'manifest.json'),'utf8'));
let posterFontBytes = 0;
for (const font of posterFontManifest) {
  const encoded = posterFontSource.match(new RegExp('"'+font.key+'": "([A-Za-z0-9+/=]+)"'))?.[1];
  if (!encoded) throw new Error('Missing poster font: '+font.key);
  const bytes = Buffer.from(encoded,'base64');
  if (bytes.length !== font.bytes || bytes.length>128*1024 || bytes.readUInt32BE(0)!==0x00010000 || createHash('sha256').update(bytes).digest('hex')!==font.sha256) throw new Error('Invalid poster font: '+font.key);
  const license = readFileSync(join(posterFontDirectory,font.key+'-LICENSE.txt'));
  if (createHash('sha256').update(license).digest('hex')!==font.licenseSha256) throw new Error('Poster font license changed: '+font.key);
  posterFontBytes += bytes.length;
}
if (posterFontManifest.length!==4 || new Set(posterFontManifest.map(font=>font.key)).size!==4 || posterFontBytes>256*1024) throw new Error('Invalid poster font collection');
console.log(`Verified ${images.length} original artwork files.`);

// USS Konrad uses independent native landscapes, never enlarged contact-sheet cells.
const konradDirectory='src/assets/play/photos/konrad';
const konradPhotos=JSON.parse(readFileSync(join(konradDirectory,'manifest.json'),'utf8'));
const konradAliases=JSON.parse(readFileSync(join(konradDirectory,'aliases.json'),'utf8'));
const konradExpected=['header',...['upper-left','upper-right','lower-left','lower-right'].flatMap(s=>['inactive','active'].map(v=>`shaft-${s}-${v}`)),'crusher-inactive','crusher-active','incinerator-inactive','incinerator-active','airlock-inactive','airlock-armed','airlock-released','self-destruct-inactive','self-destruct-start','self-destruct-middle','self-destruct-explosion','captain','jonas','orphan','faulty-wiring','good-cookin','cramped-pods','cluttered-shafts','emergency-override','slippery','loader-parked','loader-powered','loader-equipped','loader-lost','beacon','breach',...['captain','jonas','orphan'].flatMap(id=>['saved','killed'].map(state=>`${id}-${state}`))];
function konradWebpDimensions(bytes){
 for(let offset=12;offset+8<=bytes.length;){
  const kind=bytes.toString('ascii',offset,offset+4),size=bytes.readUInt32LE(offset+4),start=offset+8;
  if(kind==='VP8X')return [bytes.readUIntLE(start+4,3)+1,bytes.readUIntLE(start+7,3)+1];
  if(kind==='VP8 ')return [bytes.readUInt16LE(start+6)&0x3fff,bytes.readUInt16LE(start+8)&0x3fff];
  if(kind==='VP8L'){const bits=bytes.readUInt32LE(start+1);return [(bits&0x3fff)+1,((bits>>>14)&0x3fff)+1];}
  offset=start+size+(size%2);
 }
 throw new Error('Missing WebP dimensions');
}
if(konradPhotos.length!==konradExpected.length||new Set(konradPhotos.map(p=>p.id)).size!==konradExpected.length||konradExpected.some(id=>!konradPhotos.some(p=>p.id===id)))throw new Error('Incomplete USS Konrad photograph manifest');
const konradFiles=new Set(),konradSources=new Set();
for(const p of konradPhotos){
 const b=readFileSync(p.file),[width,height]=konradWebpDimensions(b);
 if(p.width!==width||p.height!==height||p.nativeWidth<1536||p.nativeHeight<864||width>p.nativeWidth||height>p.nativeHeight||width<1074||height<600||b.length>160*1024||p.bytes!==b.length||p.sha256!==createHash('sha256').update(b).digest('hex'))throw new Error('Invalid USS Konrad landscape: '+p.id);
 if(!/^exec-[a-f0-9-]+\.png$/.test(p.source)||konradSources.has(p.source)||konradFiles.has(p.file))throw new Error('Non-independent USS Konrad photograph: '+p.id);
 konradSources.add(p.source);konradFiles.add(p.file);
}
if(Object.keys(konradAliases).length!==9||Object.entries(konradAliases).some(([id,target])=>konradExpected.includes(id)||!konradExpected.includes(target)))throw new Error('Invalid USS Konrad aliases');
if(images.filter(p=>p.startsWith(konradDirectory+'/')).length!==40)throw new Error('Unmapped USS Konrad runtime image');
console.log('Verified 41 independent USS Konrad photographs and 9 explicit neutral aliases.');

/** Evomorph has twelve independent landscapes, never a shared portrait fallback. */
const evomorphDirectory='src/assets/play/photos/evomorph';
const evomorphManifest=JSON.parse(readFileSync(join(evomorphDirectory,'manifest.json'),'utf8'));
const evomorphExpected=['hatchling','youngling','sideswipe','shadow-dread','dead-silence','symbiotic-camouflage','acid-blood','razor-claws','razor-tail','perfect-organism','blitz-of-death','death-in-the-dark'];
const evomorphHashes=new Set(), evomorphSources=new Set();
if(evomorphManifest.length!==evomorphExpected.length)throw new Error('Incomplete Evomorph photography');
for(const id of evomorphExpected){
 const photo=evomorphManifest.find(p=>p.id===id);
 if(!photo||photo.file!==id+'.webp'||!/^exec-[a-f0-9-]+\.png$/.test(photo.source))throw new Error('Missing Evomorph source: '+id);
 const bytes=readFileSync(join(evomorphDirectory,photo.file)),hash=createHash('sha256').update(bytes).digest('hex');
 if(bytes.length!==photo.bytes||bytes.length>160*1024||hash!==photo.sha256||photo.width!==1280||photo.height!==720||photo.sourceWidth<photo.width||photo.sourceHeight<photo.height)throw new Error('Invalid Evomorph photograph: '+id);
 if(evomorphHashes.has(hash)||evomorphSources.has(photo.source))throw new Error('Reused Evomorph photograph: '+id);
 evomorphHashes.add(hash);evomorphSources.add(photo.source);
}
if(images.filter(file=>file.startsWith(evomorphDirectory+'/')).length!==evomorphExpected.length)throw new Error('Unmapped Evomorph photograph');

// Grimlash is a complete source-ID catalog, including all physical Madness positions.
const grimFolder='src/assets/play/photos/grimlash';
const grimManifest=JSON.parse(readFileSync(join(grimFolder,'manifest.json'),'utf8'));
const grimCatalog=readFileSync('supabase/functions/_shared/play/grimlash.ts','utf8');
const grimIds=new Set(['identity','header',...Array.from({length:11},(_,i)=>`madness-${i}`),...[...grimCatalog.matchAll(/\{id:'([^']+)'/g)].map(m=>m[1])]);
if(grimManifest.length!==48||grimIds.size!==48||new Set(grimManifest.map(e=>e.id)).size!==48||grimManifest.some(e=>!grimIds.has(e.id)))throw Error('Incomplete Grimlash source-ID artwork coverage');
if(new Set(grimManifest.map(e=>e.sourceSha256)).size!==48)throw Error('Grimlash requires independent scene sources');
const likenessIds=new Set(['identity','header','flaming-eyes','burning-sickle','rite-of-the-corrupted','rite-of-the-old-one','fields-of-madness','hunger-of-the-old-gods','ancient-abomination','withered-harbinger','god-of-blood-and-grain','consumes-all','death-followed','bleed-upon-the-earth','bad-moon']);
const grimReference=grimManifest.find(e=>e.id==='identity');
for(const entry of grimManifest.filter(e=>likenessIds.has(e.id))){
 if(!['approved-reference','approved-reference-edit','card-concept-edit'].includes(entry.sourceKind)||entry.identityReference?.sha256!==grimReference.sourceSha256||entry.identityReference?.source!=='Flaming Pumpkin Grimlash in Twilight.png')throw Error('Grimlash likeness reference drift: '+entry.id);
}
const grimPaths=new Set();
for(const entry of grimManifest){
 if(!(entry.id==='identity'&&entry.sourceKind==='approved-reference'&&entry.source==='Flaming Pumpkin Grimlash in Twilight.png')&&!(entry.sourceKind==='user-supplied'&&entry.id.startsWith('madness-')?new RegExp('-'+entry.id.slice(8)+'\\.png$').test(entry.source):/^exec-[a-f0-9-]+\.png$/.test(entry.source))||!/^[a-f0-9]{64}$/.test(entry.sourceSha256))throw Error('Missing Grimlash provenance: '+entry.id);
 const keys=entry.id==='identity'?['identity','portrait']:entry.id==='header'||entry.id.startsWith('madness-')?['scene']:['scene','thumbnail'];
 if(entry.nativeWidth<(entry.id==='identity'?768:1280)||entry.nativeHeight<(entry.id==='identity'?768:720))throw Error('Upscaled Grimlash source: '+entry.id);
 for(const key of keys){const asset=entry[key];if(!asset||grimPaths.has(asset.path))throw Error('Missing/duplicate Grimlash derivative: '+entry.id);const b=readFileSync(asset.path);if(b.length!==asset.bytes||createHash('sha256').update(b).digest('hex')!==asset.sha256)throw Error('Grimlash digest mismatch: '+asset.path);if(key==='thumbnail'&&b.length>35*1024)throw Error('Grimlash thumbnail budget');grimPaths.add(asset.path);}
}
const actualGrim=images.filter(p=>p.startsWith(grimFolder+'/')||p==='src/assets/play/banners/grimlash.webp'||p==='src/assets/characters/ai/grimlash.png'||p==='src/assets/collection-portraits/ai/grimlash.webp');
if(actualGrim.length!==grimPaths.size||actualGrim.some(p=>!grimPaths.has(p)))throw Error('Orphan Grimlash artwork');
console.log('Verified 47 independent Grimlash scenes, identity and 35 card thumbnails.');

// Shady Acres: source IDs are stable across alphabetical UI sorting and state changes.
const shadyFolder='src/assets/play/photos/shady-acres';
const shadyManifest=JSON.parse(readFileSync(shadyFolder+'/manifest.json','utf8'));
const shadyExpected=["header","child-1","child-2","child-3","sacrifice-0","sacrifice-1","sacrifice-2","sacrifice-3","omen-of-plague","decaying-earth","dark-fields","omen-of-death","malevolent-aura","chthonic-possession","omen-of-blood","gnarled-stalks","sally","sally-saved","sally-killed","ralph","ralph-saved","ralph-killed","cultist","cultist-saved","cultist-killed","hungers","festering","shadow","ravens","fields","hatred","lurks","terror-kids","terror-chow","terror-knows","terror-rows","terror-gas","terror-belong","terror-nobody","combine","field-west-base","field-west-harvested","field-southwest-base","field-southwest-harvested","field-south-base","field-south-harvested","field-north-base","field-north-harvested","field-inner-east-base","field-inner-east-harvested","field-outer-east-base","field-outer-east-harvested","hayfield-base","hayfield-field","hayfield-harvested","pasture-base","pasture-field","pasture-harvested"];
const shadyCurses=new Set(['omen-of-plague','decaying-earth','dark-fields','omen-of-death','malevolent-aura','chthonic-possession','omen-of-blood','gnarled-stalks']);
if(shadyManifest.length!==58||new Set(shadyManifest.map(r=>r.id)).size!==58||shadyManifest.some(r=>!shadyExpected.includes(r.id)))throw Error('Incomplete Shady Acres artwork');
if(new Set(shadyManifest.map(r=>r.sourceSha256)).size!==58||new Set(shadyManifest.map(r=>r.source)).size!==58)throw Error('Shady Acres requires 58 independent sources');
const shadyPaths=new Set();
function webpDimensions(b){
 for(let at=12;at+8<=b.length;){const tag=b.toString('ascii',at,at+4),n=b.readUInt32LE(at+4),p=at+8;
  if(tag==='VP8 ')return [b.readUInt16LE(p+6)&16383,b.readUInt16LE(p+8)&16383];
  if(tag==='VP8X')return [1+b.readUIntLE(p+4,3),1+b.readUIntLE(p+7,3)];
  if(tag==='VP8L'){const bits=b.readUInt32LE(p+1);return [(bits&16383)+1,((bits>>>14)&16383)+1];}
  at=p+n+(n%2);
 }throw Error('Missing WebP image payload');
}
for(const r of shadyManifest){
 if(!/^exec-[a-f0-9-]+\.png$/.test(r.source)||!/^[a-f0-9]{64}$/.test(r.sourceSha256)||r.nativeWidth<1280||r.nativeHeight<720)throw Error('Invalid Shady Acres original: '+r.id);
 if(!!r.thumbnail!==shadyCurses.has(r.id))throw Error('Wrong Shady Acres thumbnail mapping: '+r.id);
 for(const kind of ['scene',...(r.thumbnail?['thumbnail']:[])]){
  const a=r[kind],expectedPath=kind==='thumbnail'?shadyFolder+'/thumbs/'+r.id+'.webp':r.id==='header'?'src/assets/play/banners/shady-acres.webp':shadyFolder+'/'+r.id+'.webp';
  if(!a||a.path!==expectedPath||shadyPaths.has(a.path))throw Error('Wrong Shady Acres derivative: '+r.id);
  const b=readFileSync(a.path),size=kind==='thumbnail'?[320,180]:[1280,720];
  if(b.length!==a.bytes||b.length>(kind==='thumbnail'?35:160)*1024||createHash('sha256').update(b).digest('hex')!==a.sha256||String(webpDimensions(b))!==String(size)||a.width!==size[0]||a.height!==size[1])throw Error('Invalid Shady Acres derivative: '+a.path);
  shadyPaths.add(a.path);
 }
}
const actualShady=images.filter(p=>p.startsWith(shadyFolder+'/')||p==='src/assets/play/banners/shady-acres.webp');
if(actualShady.length!==66||actualShady.some(p=>!shadyPaths.has(p)))throw Error('Orphan Shady Acres artwork');
console.log('Verified 58 independent Shady Acres scenes and 8 chooser thumbnails.');

// Tormentor: original scenes plus independent deactivated/sprung states.
const tormentorDirectory='src/assets/play/photos/tormentor';
const tormentorPhotos=JSON.parse(readFileSync(join(tormentorDirectory,'manifest.json'),'utf8'));
const tormentorExpected=['header','unseen','locked','unlocked','infestation-box','razor-maze','super-saw','electric-cage','swinging-blades','temple-drills','the-slicer','reverse-bear-trap','guillotine','fireworks-target','drowning-tank','unfair-traps','horrifying-traps','overkill-traps','endless-traps','no-escape','the-ultimate-trap','game-over','we-have-to-help','help-im-trapped','you-dont-deserve-to-live','lets-play-a-game','live-or-die','tick-tock','no-respect-for-life','faulty-construction'];
const tormentorTrapIds=['infestation-box','razor-maze','super-saw','electric-cage','swinging-blades','temple-drills','the-slicer','reverse-bear-trap','guillotine','fireworks-target','drowning-tank'];
tormentorExpected.push(...tormentorTrapIds.flatMap(id=>['deactivated','sprung'].map(state=>id+'-'+state)));
if(tormentorPhotos.map(x=>x.id).sort().join()!==tormentorExpected.sort().join()||new Set(tormentorPhotos.map(x=>x.originalSha256)).size!==52)throw Error('Incomplete or reused Tormentor scenes');
for(const photo of tormentorPhotos){
 if(photo.nativeWidth!==1536||photo.nativeHeight!==1024||!/^exec-[a-f0-9-]+\.png$/.test(photo.source))throw Error('Invalid Tormentor original: '+photo.id);
 for(const derivative of [photo,...(photo.thumbnail?[photo.thumbnail]:[])]){
  const bytes=readFileSync(derivative.file);
  if(createHash('sha256').update(bytes).digest('hex')!==derivative.sha256||bytes.length!==derivative.bytes||bytes.length>(derivative===photo?160:35)*1024)throw Error('Invalid Tormentor derivative: '+derivative.file);
 }
}
if(images.filter(file=>file.startsWith(tormentorDirectory+'/')).length!==102)throw Error('Unmapped Tormentor photograph');

// Warehouse: 33 independent native photographs, plus deliberate Click/door aliases.
const marrekFolder='src/assets/play/photos/marrek';
const marrekManifest=JSON.parse(readFileSync(join(marrekFolder,'manifest.json'),'utf8'));
const marrekAliases=JSON.parse(readFileSync(join(marrekFolder,'aliases.json'),'utf8'));
const marrekExpected=['header',...['main','dock-a','dock-b'].flatMap(id=>[id+'-locked',id+'-unlocked']),...['zipp','friend','supervisor'].flatMap(id=>[id,id+'-saved',id+'-killed']),'forklift-off','forklift-on','plank-off','plank-on','racks','scatter','days','relock','heads','smarter','trucks','trap',...['could-be-anywhere','safer-up-there','saw-the-killer','open-boxes','pushed'].map(id=>'terror-'+id)];
if(marrekManifest.length!==33||new Set(marrekManifest.map(p=>p.id)).size!==33||marrekExpected.some(id=>!marrekManifest.some(p=>p.id===id))||new Set(marrekManifest.map(p=>p.source)).size!==33||new Set(marrekManifest.map(p=>p.sourceSha256)).size!==33)throw Error('Incomplete/duplicate Warehouse sources');
const marrekPaths=new Set();
for(const p of marrekManifest){
 if(!/^exec-[a-f0-9-]+\.png$/.test(p.source)||p.nativeWidth<1536||p.nativeHeight<1024||!p.prompt||!/^\d+% \d+%$/.test(p.position))throw Error('Invalid Warehouse source: '+p.id);
 for(const [thumb,d] of [[false,p],[true,p.thumbnail]]){const expected=thumb?`${marrekFolder}/${p.id}-thumb.webp`:p.id==='header'?'src/assets/play/banners/marrek.webp':`${marrekFolder}/${p.id}.webp`;if(!d||d.file!==expected||marrekPaths.has(d.file))throw Error('Invalid Warehouse mapping: '+p.id);const b=readFileSync(d.file),[w,h]=konradWebpDimensions(b);if(w!==d.width||h!==d.height||w>p.nativeWidth||h>p.nativeHeight||(w<(thumb?399:1279)||w>(thumb?400:1280))||b.length!==d.bytes||b.length>(thumb?35:160)*1024||createHash('sha256').update(b).digest('hex')!==d.sha256)throw Error('Invalid Warehouse derivative: '+d.file);marrekPaths.add(d.file);}
}
const actualMarrek=images.filter(p=>p.startsWith(marrekFolder+'/')||p==='src/assets/play/banners/marrek.webp');
if(actualMarrek.length!==66||actualMarrek.some(p=>!marrekPaths.has(p))||JSON.stringify(marrekAliases)!==JSON.stringify({'terror-click-main':'main-unlocked','terror-click-dock-a':'dock-a-unlocked','terror-click-dock-b':'dock-b-unlocked'}))throw Error('Unmapped Warehouse art/aliases');
console.log('Verified 33 independent Warehouse scenes, 66 bounded derivatives and three deliberate Click/Exit aliases.');

// Big Bad Wolf assets correspond to the source catalog, with independent photos
// for each mode, reveal, and named Terror cause.
const wolfFolder = 'src/assets/play/photos/big-bad-wolf';
const wolfPhotos = JSON.parse(readFileSync(join(wolfFolder, 'manifest.json'), 'utf8'));
const wolfCatalog = readFileSync('supabase/functions/_shared/play/bigBadWolf.ts', 'utf8');
const wolfExpected = new Set(['header', 'track', 'slay', 'both',
  ...[...wolfCatalog.matchAll(/\{ id: "([a-z0-9-]+)"/g)].map(match => match[1])]);
const wolfSources = new Set();
const wolfFiles = new Set();
const wolfDigests = new Set();
function checkWolfPhoto(photo, budget, dimensions) {
  const bytes = readFileSync(photo.file);
  const digest = createHash('sha256').update(bytes).digest('hex');
  const size = konradWebpDimensions(bytes);
  if (wolfFiles.has(photo.file) || wolfDigests.has(digest) || digest !== photo.sha256 ||
      bytes.length !== photo.bytes || bytes.length > budget ||
      size[0] !== photo.width || size[1] !== photo.height ||
      size[0] !== dimensions[0] || size[1] !== dimensions[1]) {
    throw new Error('Invalid or reused Wolf photograph: ' + photo.file);
  }
  wolfFiles.add(photo.file);
  wolfDigests.add(digest);
}
if (wolfExpected.size !== 23 || wolfPhotos.length !== 23) throw new Error('Incomplete Wolf artwork');
for (const photo of wolfPhotos) {
  if (!wolfExpected.delete(photo.id) || wolfSources.has(photo.source) || !/^exec-[a-f0-9-]+\.png$/.test(photo.source) ||
      photo.width > photo.nativeWidth || photo.height > photo.nativeHeight) {
    throw new Error('Invalid Wolf source image: ' + photo.id);
  }
  wolfSources.add(photo.source);
  checkWolfPhoto(photo, 160 * 1024, photo.id === 'header' ? [1500, 500] : [1280, 720]);
  if (photo.thumbnail) checkWolfPhoto(photo.thumbnail, 40 * 1024, [320, 180]);
}
if (wolfExpected.size || wolfFiles.size !== 33 || images.filter(file => file.startsWith(wolfFolder + '/')).length !== 32) {
  throw new Error('Incomplete Wolf runtime artwork mapping');
}
console.log('Verified 23 independent Big Bad Wolf photographs and 10 choice thumbnails.');

const woodsFolder = 'src/assets/play/photos/storybook-woods';
const woodsBanner = 'src/assets/play/banners/storybook-woods.webp';
const woodsPhotos = JSON.parse(readFileSync(join(woodsFolder, 'manifest.json'), 'utf8'));
const woodsExpected = new Set([
  'banner', 'toll-on', 'toll-off', 'raft-on', 'raft-off', 'breadcrumb', 'breadcrumb-off', 'primrose',
  ...['hansel', 'woodsman', 'piper'].flatMap(id => [id, id + '-saved', id + '-killed']),
  'treats', 'out', 'moon-clearing', 'moon-meadow', 'moon-glen',
]);
const woodsFiles = new Set();
const woodsSources = new Set();
const woodsDigests = new Set();
for (const photo of woodsPhotos) {
  const file = photo.id === 'banner' ? woodsBanner : join(woodsFolder, photo.id + '.webp');
  const bytes = readFileSync(file);
  const digest = createHash('sha256').update(bytes).digest('hex');
  const [width, height] = konradWebpDimensions(bytes);
  const [expectedWidth, expectedHeight] = photo.id === 'banner' ? [1500, 500] : [1280, 720];
  if (!woodsExpected.delete(photo.id) || photo.file !== file || woodsSources.has(photo.source) ||
      !/^exec-[a-f0-9-]+\.png$/.test(photo.source) || !photo.prompt || !photo.surface ||
      width !== expectedWidth || height !== expectedHeight || width > photo.nativeWidth || height > photo.nativeHeight ||
      bytes.length !== photo.bytes || bytes.length > 160 * 1024 || digest !== photo.sha256 || woodsDigests.has(digest)) {
    throw new Error('Invalid or reused Storybook Woods photograph: ' + file);
  }
  woodsFiles.add(file);
  woodsSources.add(photo.source);
  woodsDigests.add(digest);
}
const woodsRuntime = images.filter(file => file === woodsBanner || file.startsWith(woodsFolder + '/'));
if (woodsExpected.size || woodsFiles.size !== 22 || woodsRuntime.length !== woodsFiles.size ||
    woodsRuntime.some(file => !woodsFiles.has(file))) {
  throw new Error('Incomplete Storybook Woods runtime artwork mapping');
}
console.log('Verified 22 original Storybook Woods photographs with bounded derivatives and complete surface mapping.');

const intruderFolder = 'src/assets/play/photos/intruders';
const intruderCatalog = readFileSync('supabase/functions/_shared/play/intruders.ts', 'utf8');
const intruderExpected = new Set(['header', ...[...intruderCatalog.matchAll(/\{id:'([a-z0-9-]+)',\s*name:/g)].map(match => match[1])]);
const terrorIds = new Set([...intruderCatalog.matchAll(/\{id:'([a-z0-9-]+)',name:[^\n]+quantity:/g)].map(match => match[1]));
const intruderPortraits = new Set(['trish','baghead','zeke']);
const intruderPhotos = JSON.parse(readFileSync(join(intruderFolder, 'manifest.json'), 'utf8'));
const intruderFiles = new Set();
const intruderOriginals = new Set(intruderPhotos.map(photo => photo.originalSha256));
if (intruderExpected.size !== 22 || intruderPhotos.length !== 22 || intruderOriginals.size !== 22) {
  throw new Error('Incomplete or reused Intruder photography');
}
for (const photo of intruderPhotos) {
  if (!intruderExpected.delete(photo.id) || !/^exec-[a-f0-9-]+\.png$/.test(photo.source) ||
      !/^[a-f0-9]{64}$/.test(photo.originalSha256) ||
      photo.width > photo.nativeWidth || photo.height > photo.nativeHeight) {
    throw new Error('Invalid Intruder source: ' + photo.id);
  }
  const banner = photo.id === 'header';
  const portrait = intruderPortraits.has(photo.id);
  const thumb = !banner && !portrait && !terrorIds.has(photo.id);
  if (thumb !== !!photo.thumbnail) throw new Error('Unexpected Intruder thumbnail mapping: ' + photo.id);
  const variants = [{...photo, expected:banner?'src/assets/play/banners/intruders.webp':join(intruderFolder,photo.id+'.webp'),
    dimensions:banner?[photo.width,photo.height]:portrait?[360,540]:[864,486], budget:160}];
  if (thumb) variants.push({...photo.thumbnail,expected:join(intruderFolder,photo.id+'-thumb.webp'),dimensions:[288,162],budget:35});
  for (const {file,expected,width,height,dimensions,budget,bytes,sha256} of variants) {
    const source=readFileSync(file);
    const [w,h]=konradWebpDimensions(source);
    if (file!==expected||intruderFiles.has(file)||w!==width||h!==height||w!==dimensions[0]||h!==dimensions[1]||
        source.length!==bytes||bytes>budget*1024||createHash('sha256').update(source).digest('hex')!==sha256) {
      throw new Error('Invalid Intruder derivative: ' + file);
    }
    intruderFiles.add(file);
  }
}
if (intruderExpected.size || intruderFiles.size !== 31 ||
    images.some(file => file.startsWith(intruderFolder+'/') && !intruderFiles.has(file))) {
  throw new Error('Unmapped Intruder runtime photograph');
}
console.log('Verified 22 independent Intruder photographs and 9 choice thumbnails.');

const wingardFolder='src/assets/play/photos/wingard';
const wingardManifest=JSON.parse(readFileSync(join(wingardFolder,'manifest.json'),'utf8'));
const wingardExpected=[
  'header','tools','nails','rope','wood','snare','slingshot','nail-bat','spear','disemboweler','nail-trap','nailgun',
  'sawed-off','porcupine','obliterator','snare-set','nail-trap-set','outsider','boyfriend','neighbor',
  'resourceful','alarm','alarm-active','scooter','scooter-with-you','boat','my-house','happening','random-attack','booby-traps','escape',
  ...['tools','nails','rope','wood'].map(id=>id+'-held'),
  ...['snare','slingshot','nail-bat','spear','disemboweler','nail-trap','nailgun','sawed-off','porcupine','obliterator'].map(id=>id+'-blueprint'),
  ...['outsider','boyfriend','neighbor'].flatMap(id=>[id+'-saved',id+'-killed']),
];
if(Object.keys(wingardManifest).length!==wingardExpected.length ||
  new Set(Object.values(wingardManifest).map(photo=>photo.sourceSha256)).size!==wingardExpected.length) {
  throw Error('Incomplete or duplicate Wingard Cottage photography');
}
const wingardPaths=new Set();
for(const id of wingardExpected) {
  const shot=wingardManifest[id];
  if(!shot || !shot.prompt || !/^[a-f0-9]{64}$/.test(shot.sourceSha256)) throw Error('Missing Wingard Cottage photo provenance: '+id);
  for(const [kind,maxBytes] of [['hero',160*1024],['tile',35*1024]]) {
    const expected=kind==='tile'?`${id}-tile.webp`:id==='header'?'../../banners/wingard.webp':`${id}.webp`;
    const derivative=shot[kind];
    if(derivative.file!==expected) throw Error('Wrong Wingard Cottage artwork mapping: '+id);
    const file=join(wingardFolder,derivative.file);
    const bytes=readFileSync(file);
    const [width,height]=konradWebpDimensions(bytes);
    if(width!==derivative.size[0] || height!==derivative.size[1] || width>shot.sourceSize[0] || height>shot.sourceSize[1] ||
      bytes.length!==derivative.bytes || bytes.length>maxBytes || createHash('sha256').update(bytes).digest('hex')!==derivative.sha256) {
      throw Error('Invalid Wingard Cottage derivative: '+file);
    }
    wingardPaths.add(file);
  }
}
if(images.filter(file=>file.startsWith(wingardFolder+'/')||file==='src/assets/play/banners/wingard.webp').some(file=>!wingardPaths.has(file))) {
  throw Error('Unmapped Wingard Cottage artwork');
}

// Hunter's distinct model states and named cards must all have independent originals.
const hunterDirectory='src/assets/play/photos/hunter';
const hunterPhotos=JSON.parse(readFileSync(join(hunterDirectory,'manifest.json'),'utf8'));
const hunterExpected=['header','mark-v','mark-v-shutdown','mark-v-ally','mark-v-destroyed','mark-x','titanium-tissue','cybernetic-agility','reinforced-endoskeleton','minigun','relentless-pursuit','termination-mode','adaptive-ai','titanium-shield','advanced-ai','counter-measures','shock-awe','mark-v-parts-2','mark-v-parts-1','mark-v-parts-0','part-1','part-2','part-3','part-1-installed','part-2-installed','part-3-installed','ally-idle','ally-attack','ally-move','ally-block','part-4','part-4-installed'];
if(hunterPhotos.length!==hunterExpected.length||new Set(hunterPhotos.map(p=>p.id)).size!==hunterExpected.length||hunterExpected.some(id=>!hunterPhotos.some(p=>p.id===id)))throw Error('Incomplete Hunter photograph manifest');
const hunterFiles=new Set(),hunterSources=new Set();
for(const p of hunterPhotos){
 const b=readFileSync(p.file),[width,height]=konradWebpDimensions(b);
 if(width!==p.width||height!==p.height||p.nativeWidth<width||p.nativeHeight<height||p.nativeWidth<1536||b.length>160*1024||b.length!==p.bytes||createHash('sha256').update(b).digest('hex')!==p.sha256)throw Error('Invalid Hunter photograph '+p.id);
 if(!/^exec-[a-f0-9-]+\.png$/.test(p.source)||hunterSources.has(p.source)||!/^\w{64}$/.test(p.sourceSha256))throw Error('Missing independent Hunter original '+p.id);
 hunterSources.add(p.source);hunterFiles.add(p.file);
 if(p.thumbnail){const t=readFileSync(p.thumbnail.file);if(t.length>35*1024||t.length!==p.thumbnail.bytes||createHash('sha256').update(t).digest('hex')!==p.thumbnail.sha256||konradWebpDimensions(t).join()!=='288,162')throw Error('Invalid Hunter thumbnail '+p.id);hunterFiles.add(p.thumbnail.file);}
}
if(images.filter(p=>p.startsWith(hunterDirectory+'/')||p==='src/assets/play/banners/hunter.webp').some(p=>!hunterFiles.has(p)))throw Error('Unmapped Hunter photograph');
console.log('Verified 32 independent Hunter photographs and 9 chooser thumbnails.');

// Sunnydaze has independent state photographs, never a generic mall fallback.
const mallDirectory='src/assets/play/photos/sunnydaze';
const mallPhotos=JSON.parse(readFileSync(join(mallDirectory,'manifest.json'),'utf8'));
const mallExpected=['savior','header','bart','girl','twisted-bond','lockdown','wet-floors','food-fight','escalators','nerds','chopper-parked','savior-exited','savior-lost','bart-saved','bart-killed','girl-saved','girl-killed','chopper-riding','chopper-destroyed',...Array.from({length:4},(_,t)=>['idle','ignore-terror','move-a','recover','react'].map(a=>`savior-trust-${t}-${a}`)).flat(),...['surplus','boards','zap','joystick','sporting','smokin'].flatMap(id=>Array.from({length:['surplus','smokin'].includes(id)?2:4},(_,mask)=>`store-${id}-${mask}`))];
if(mallPhotos.length!==mallExpected.length||new Set(mallPhotos.map(p=>p.id)).size!==mallExpected.length||mallExpected.some(id=>!mallPhotos.some(p=>p.id===id)))throw Error('Incomplete Mall photographs');
const mallFiles=new Set(),mallSources=new Set();
for(const p of mallPhotos){const b=readFileSync(p.file);if(konradWebpDimensions(b).join()!==[p.width,p.height].join()||p.bytes!==b.length||b.length>160*1024||p.nativeWidth<p.width||p.nativeHeight<p.height||createHash('sha256').update(b).digest('hex')!==p.sha256||!/^exec-[a-f0-9-]+\.png$/.test(p.source)||!/^\w{64}$/.test(p.sourceSha256)||mallSources.has(p.source))throw Error('Invalid independent Mall photo '+p.id);mallSources.add(p.source);mallFiles.add(p.file);}
if(images.filter(p=>p.startsWith(mallDirectory+'/')||p==='src/assets/play/banners/sunnydaze.webp').some(p=>!mallFiles.has(p)))throw Error('Unmapped Mall artwork');
console.log('Verified 59 independent Sunnydaze Mall photographs, including 20 Trust/action and 20 store-wall states.');

const slayerDirectory = 'src/assets/play/photos/slayer';
const slayerPhotos = JSON.parse(readFileSync(join(slayerDirectory,'manifest.json'),'utf8'));
const slayerChoices = ['mind-control','renewed-determination','master-plan','in-my-head','rift-collapse',
  'welcome-to-my-world','lets-finish-this','interdimensional-interference','interdimensional-focus','zealous-attacks'];
const slayerExpected = ['our','mirror','collapsed','header', ...Array.from({length: 7}, (_, count) => `mirror-victims-${count}`),...slayerChoices,'sky-turned-black','so-many-gone',
  'people-disappearing','through-the-wall','hyperdimensional-travel','detect-blood','after-me',
  'what-is-this-place','dark-and-cold','something-evil'];
const slayerPaths = new Set();
const slayerSources = new Set();
for (const photo of slayerPhotos) {
  const file = photo.id === 'header' ? 'src/assets/play/banners/slayer.webp' : join(slayerDirectory,`${photo.id}.webp`);
  if (!slayerExpected.includes(photo.id) || photo.file !== file ||
    slayerPaths.has(photo.file) || slayerSources.has(photo.source) || !/^exec-[a-f0-9-]+\.png$/.test(photo.source) ||
    !/^[a-f0-9]{64}$/.test(photo.sourceSha256) || photo.nativeWidth < 1536 || photo.nativeWidth < photo.width || photo.nativeHeight < photo.height) {
    throw Error('Invalid Slayer source or mapping: ' + photo.id);
  }
  slayerSources.add(photo.source);
  if (Boolean(photo.thumbnail) !== slayerChoices.includes(photo.id) ||
      photo.thumbnail && photo.thumbnail.file !== join(slayerDirectory,`${photo.id}-thumb.webp`)) {
    throw Error('Invalid Slayer chooser mapping: ' + photo.id);
  }
  for (const [entry, width, height, budget] of [
    [photo, photo.width, photo.height, 160 * 1024],
    ...(photo.thumbnail ? [[photo.thumbnail,288,162,35 * 1024]] : []),
  ]) {
    const bytes = readFileSync(entry.file);
    if (konradWebpDimensions(bytes).join() !== [width,height].join() ||
        bytes.length !== entry.bytes || bytes.length > budget || createHash('sha256').update(bytes).digest('hex') !== entry.sha256) {
      throw Error('Invalid Slayer photograph: ' + entry.file);
    }
    slayerPaths.add(entry.file);
  }
}
if (slayerSources.size !== slayerExpected.length ||
    images.some(file => file.startsWith(slayerDirectory+'/') && !slayerPaths.has(file))) {
  throw Error('Incomplete or unmapped Slayer photography');
}
console.log('Verified 31 original Slayer photographs and 10 chooser thumbnails.');

const falconwoodFolder = 'src/assets/play/photos/falconwood';
const falconwoodManifest = JSON.parse(readFileSync(join(falconwoodFolder,'manifest.json'),'utf8'));
const falconwoodTerror = ['code-blue','neverending-attacks','retreat','run-up-that-hill','scared','changing-room','indecision','make-out-closet'];
const falconwoodPhotos = [
  'header','father','friend','code','lab','hunt','hunt-active','hunt-cleared','friend-prone','spell-book','telekinesis',
  'father-success','friend-success','code-success','lab-success',
  'dry','dry-off','packed','freaks','opened','closed','van','van-off',
  ...['father-person','friend-person','code-person','lab-person','hunt-person','conspiracy-theorist','head-researcher']
    .flatMap(id => [id,id+'-saved',id+'-killed']),
  ...falconwoodTerror,
];
if (Object.keys(falconwoodManifest).length !== falconwoodPhotos.length ||
    new Set(Object.values(falconwoodManifest).map(shot => shot.sourceSha256)).size !== falconwoodPhotos.length) {
  throw Error('Incomplete or duplicate Falconwood photography');
}
const falconwoodFiles = new Set();
for (const id of falconwoodPhotos) {
  const shot = falconwoodManifest[id];
  const file = id === 'header' ? 'src/assets/play/banners/falconwood.webp' : join(falconwoodFolder,id+'.webp');
  if (!shot?.prompt || shot.file !== file || !/^exec-[a-f0-9-]+\.png$/.test(shot.source) ||
      !/^[a-f0-9]{64}$/.test(shot.sourceSha256) || !!shot.thumbnail !== falconwoodTerror.includes(id)) {
    throw Error('Invalid Falconwood provenance: ' + id);
  }
  const derivatives = [[file,shot,160*1024]];
  if (shot.thumbnail) derivatives.push([join(falconwoodFolder,id+'-thumb.webp'),shot.thumbnail,35*1024]);
  for (const [path,expected,budget] of derivatives) {
    const bytes = readFileSync(path);
    const [width,height] = konradWebpDimensions(bytes);
    if (width !== expected.width || height !== expected.height || width > shot.nativeWidth || height > shot.nativeHeight ||
        bytes.length !== expected.bytes || bytes.length > budget || createHash('sha256').update(bytes).digest('hex') !== expected.sha256) {
      throw Error('Invalid Falconwood derivative: ' + path);
    }
    falconwoodFiles.add(path);
  }
}
if (images.some(file => file.startsWith(falconwoodFolder+'/') && !falconwoodFiles.has(file))) throw Error('Unmapped Falconwood artwork');
console.log('Verified 52 independent Falconwood photographs and eight Terror thumbnails.');

const organismFolder = 'src/assets/play/photos/organism';
const organismPhotos = JSON.parse(readFileSync(join(organismFolder,'manifest.json'),'utf8'));
const organismPortraits = ['red-exposed','black-exposed','grey-exposed','red-safe','black-safe','grey-safe','tough','six','five'];
const organismCards = ['reductive','cognitive','regenerative','acidic','legs','skin'];
const organismTerror = ['absorbed','hit-run','trust','destroying-tests','must-be-you','survive','vulnerable','alone','anywhere'];
const organismExpected = new Set(['header',...organismPortraits,...organismCards,...organismTerror]);
const organismFiles = new Set();
const organismSources = new Set();
for(const photo of organismPhotos) {
  const banner = photo.id==='header';
  const file = banner?'src/assets/play/banners/organism.webp':join(organismFolder,photo.id+'.webp');
  const dimensions = banner?[1152,480]:organismPortraits.includes(photo.id)?[640,800]:[960,540];
  if(!organismExpected.delete(photo.id)||photo.file!==file||organismSources.has(photo.sourceSha256)||
    !/^exec-[a-f0-9-]+\.png$/.test(photo.source)||!/^[a-f0-9]{64}$/.test(photo.sourceSha256)||
    photo.nativeWidth<dimensions[0]||photo.nativeHeight<dimensions[1]||
    Boolean(photo.thumbnail)!==organismCards.includes(photo.id)) throw Error('Invalid Organism source or mapping: '+photo.id);
  organismSources.add(photo.sourceSha256);
  if(photo.thumbnail&&photo.thumbnail.file!==join(organismFolder,photo.id+'-thumb.webp')) throw Error('Invalid Organism chooser: '+photo.id);
  const variants = [[photo,dimensions,96*1024]];
  if(photo.thumbnail) variants.push([photo.thumbnail,[288,162],22*1024]);
  for(const [entry,size,budget] of variants) {
    const bytes=readFileSync(entry.file);
    if(organismFiles.has(entry.file)||konradWebpDimensions(bytes).join()!==size.join()||
      [entry.width,entry.height].join()!==size.join()||bytes.length!==entry.bytes||bytes.length>budget||
      createHash('sha256').update(bytes).digest('hex')!==entry.sha256) throw Error('Invalid Organism photograph: '+entry.file);
    organismFiles.add(entry.file);
  }
}
if(organismExpected.size||organismFiles.size!==31||
  images.some(file=>file.startsWith(organismFolder+'/')&&!organismFiles.has(file))) throw Error('Incomplete Organism art set');
console.log('Verified 25 original Organism photographs and 6 chooser thumbnails.');

// The Station stack shares one responsive runtime WebP per photographed state.
const stationDirectory='src/assets/play/photos/station-2891';
const stationManifest=JSON.parse(readFileSync(join(stationDirectory,'manifest.json'),'utf8'));
const stationImages=images.filter(file=>file.startsWith(stationDirectory+'/'));
const stationExpected=[
 'banner','helipad','departure','flight','airport','frostbite',
 'skidozer-parked','skidozer-in-use','lab-intact','lab-breached','heavy-storm','cache-hidden','armory',
 ...['doctor','chef','comms'].flatMap(role=>[role,`${role}-saved`,`${role}-killed`]),'char','thule',
 ...['happy-hour','not-safe','tell-me','generator','they-left','cant-stay','by-morning','chopper-supplies'].map(terror=>`terror-${terror}`),
];
if(stationImages.length!==stationExpected.length||Object.keys(stationManifest).length!==stationExpected.length)
 throw new Error('Station artwork coverage does not match the supported states');
const stationArtModule=readFileSync('src/components/play/stationArt.ts','utf8');
const stationSources=new Set();
for(const name of stationExpected){
 const entry=stationManifest[name], file=join(stationDirectory,`${name}.webp`);
 if(!entry||!/^exec-[a-f0-9-]+\.png$/.test(entry.source)||stationSources.has(entry.source)||!stationArtModule.includes(`/station-2891/${name}.webp`))
  throw new Error('Unmapped Station photograph: '+name);
 stationSources.add(entry.source);
 const bytes=readFileSync(file), [width,height]=konradWebpDimensions(bytes);
 if(entry.width!==width||entry.height!==height||width<1440||height<460||
   width>entry.nativeWidth||height>entry.nativeHeight||
   entry.bytes!==bytes.length||entry.sha256!==createHash('sha256').update(bytes).digest('hex'))
  throw new Error('Invalid Station photograph: '+name);
}
console.log(`Verified ${stationImages.length} Station photographs and their runtime mappings.`);

const ratchetFolder = 'src/assets/play/photos/ratchet-lady';
const ratchetManifest = JSON.parse(readFileSync(join(ratchetFolder,'manifest.json'),'utf8'));
const ratchetCards = ['raining-maniacs','feed-the-madness','hold-her-down','manic-burst','dark-injection',
  'bloodfear','shield-of-madness','blood-drive','insanity-lust'];
const ratchetExpected = new Set(['banner', ...Array.from({length:7}, (_, count) => 'maniacs-'+count),
  ...ratchetCards, 'keep-her-busy','join-us-or-die','leave-her-to-me','tend-to-your-wounds','bloodletting']);
const ratchetFiles = new Set();
const ratchetSources = new Set();
for (const photo of ratchetManifest) {
  if (!ratchetExpected.delete(photo.id) || !/^exec-[a-f0-9-]+\.png$/.test(photo.source) ||
      !/^[a-f0-9]{64}$/.test(photo.sourceSha256) || ratchetSources.has(photo.sourceSha256) ||
      Boolean(photo.thumbnail) !== ratchetCards.includes(photo.id)) throw Error('Invalid Ratchet Lady source: ' + photo.id);
  ratchetSources.add(photo.sourceSha256);
  const width = photo.id === 'banner' ? 1440 : photo.id.startsWith('maniacs-') ? 1280 : 1152;
  for (const [entry, suffix, expectedWidth, limit] of [[photo.hero,'',width,160*1024],[photo.thumbnail,'-thumb',288,24*1024]]) {
    if (!entry) continue;
    if (entry.file !== join(ratchetFolder,photo.id+suffix+'.webp') || ratchetFiles.has(entry.file)) throw Error('Unmapped Ratchet Lady photograph');
    const bytes = readFileSync(entry.file);
    const size = konradWebpDimensions(bytes);
    if (size[0] !== expectedWidth || size.join() !== [entry.width,entry.height].join() ||
        bytes.length !== entry.bytes || bytes.length > limit ||
        createHash('sha256').update(bytes).digest('hex') !== entry.sha256) throw Error('Invalid Ratchet Lady photograph: ' + entry.file);
    ratchetFiles.add(entry.file);
  }
}
if (ratchetExpected.size || ratchetFiles.size !== 31 ||
    images.some(file => file.startsWith(ratchetFolder+'/') && !ratchetFiles.has(file))) throw Error('Incomplete Ratchet Lady photography');
console.log('Verified 22 original Ratchet Lady photographs and 9 chooser thumbnails.');

const mortFolder = 'src/assets/play/photos/mort';
const mortSuspects = ['razorface', 'krampus', 'hans', 'hunter', 'tormentor', 'geppetto', 'wolf', 'ratchet', 'fright', 'baghead'];
const mortTraitGlyphs = ['mask', 'series', 'height', 'style', 'genre', 'villain', 'game'].map(id => 'trait-' + id);
const mortNames = new Set(['banner', 'anonymous', 'paranoia', 'whispers', 'snitches', 'notorious', 'stockholm', 'quick',
  'dossier-backdrop', ...mortTraitGlyphs, ...mortSuspects.flatMap(id => [id, `${id}-active`, `${id}-finale`, `${id}-profile`])]);
const mortManifest = JSON.parse(readFileSync(join(mortFolder, 'manifest.json'), 'utf8'));
const mortHashes = new Set();
for (const photo of mortManifest) {
  const file = join(mortFolder, photo.file);
  if (!mortNames.delete(photo.id) || photo.file !== `${photo.id}.webp` || !/^exec-[a-f0-9-]+\.png$/.test(photo.source)) {
    throw Error('Unmapped Mort art: ' + file);
  }
  const bytes = readFileSync(file);
  const hash = createHash('sha256').update(bytes).digest('hex');
  const isGlyph = mortTraitGlyphs.includes(photo.id);
  if (bytes.length !== photo.bytes || bytes.length > (isGlyph ? 4 : 125) * 1024 ||
      (isGlyph && (photo.width !== 64 || photo.height !== 64)) ||
      konradWebpDimensions(bytes).join() !== [photo.width, photo.height].join() ||
      hash !== photo.sha256 || mortHashes.has(hash)) throw Error('Invalid or duplicate Mort art: ' + file);
  mortHashes.add(hash);
}
if (mortNames.size || images.filter(file => file.startsWith(mortFolder + '/')).length !== mortManifest.length) {
  throw Error('Incomplete Mort art');
}
console.log('Verified 49 Mort photographs and seven trait glyphs.');

const razorfaceFolder = 'src/assets/play/photos/razorface';
const razorfaceManifest = JSON.parse(readFileSync(join(razorfaceFolder, 'manifest.json'), 'utf8'));
const razorfaceThumbnails = [
  'helleport', 'soulbound', 'life-drain', 'infinite-despair', 'chains-of-torment', 'taste-our-pleasures',
  'i-feast-on-your-pain', 'the-pain-of-judgment', 'the-pain-of-salvation',
];
const razorfaceNames = new Set([
  'banner', 'experience-unbound', 'the-gift-of-pain', 'explorers-of-the-flesh', 'a-waste-of-good-suffering',
  'a-delicious-sacrifice', 'you-call-i-come', 'a-lamb-to-the-slaughter', 'torturous-embrace', 'unbound',
  'experience-unbound-afflicted', 'the-gift-of-pain-purged', 'explorers-of-the-flesh-purged',
  'a-waste-of-good-suffering-purged', 'a-delicious-sacrifice-purged', 'you-call-i-come-purged',
  'a-lamb-to-the-slaughter-purged', 'torturous-embrace-purged',
  ...razorfaceThumbnails,
]);
const razorfaceHashes = new Set();
for (const photo of razorfaceManifest) {
  const path = join(razorfaceFolder, `${photo.id}.webp`);
  const needsThumb = razorfaceThumbnails.includes(photo.id);
  if (!razorfaceNames.delete(photo.id) || !/^exec-[a-f0-9-]+\.png$/.test(photo.source) ||
      photo.width !== 900 || photo.height !== 600 || needsThumb !== Boolean(photo.thumbSha256)) {
    throw Error('Unmapped Razorface art: ' + path);
  }
  const bytes = readFileSync(path);
  if (bytes.length > 145 * 1024 || konradWebpDimensions(bytes).join() !== '900,600' ||
      createHash('sha256').update(bytes).digest('hex') !== photo.sha256 || razorfaceHashes.has(photo.sha256)) {
    throw Error('Invalid or duplicate Razorface art: ' + path);
  }
  razorfaceHashes.add(photo.sha256);
  if (needsThumb) {
    const thumbnail = readFileSync(join(razorfaceFolder, `${photo.id}-thumb.webp`));
    if (thumbnail.length > 45 * 1024 || konradWebpDimensions(thumbnail)[0] !== 320 ||
        createHash('sha256').update(thumbnail).digest('hex') !== photo.thumbSha256) {
      throw Error('Invalid Razorface thumbnail: ' + photo.id);
    }
  }
}
if (razorfaceNames.size ||
    images.filter(file => file.startsWith(razorfaceFolder + '/')).length !== razorfaceManifest.length + razorfaceThumbnails.length) {
  throw Error('Incomplete Razorface art');
}
console.log('Verified all 27 Razorface photographs and nine chooser thumbnails.');

const podarchDir = 'src/assets/play/photos/podarchs';
const podarchReveals = ['mob', 'obstinate', 'hysteria', 'targeted', 'urgency', 'greenhouse', 'countdown', 'leader'];
const podarchStills = ['banner', 'docile', 'hostile', 'flowers', 'pod', 'assimilation', 'ruins', 'lifeform', 'mutation', 'possessed', 'less-human'];
const podarchCountdown = Array.from({length: 7}, (_, n) => `countdown-${n}`);
const podarchPortraits = Array.from({length: 12}, (_, n) => `assimilation-${n + 1}`);
const podarchPhotos = [
  ...podarchStills, ...podarchCountdown, 'assimilation-empty', ...podarchReveals, ...podarchPortraits,
  ...[...podarchReveals, ...podarchPortraits].map(id => id + '-thumb'),
];
const podarchHashes = new Set();
for (const id of podarchPhotos) {
  const bytes = readFileSync(join(podarchDir, id + '.webp'));
  const [width, height] = konradWebpDimensions(bytes);
  const thumb = id.endsWith('-thumb');
  const hash = createHash('sha256').update(bytes).digest('hex');
  if (bytes.length > (thumb ? 24 : 96) * 1024 || (thumb ? width !== 288 || height !== 162 : width < 500 || height < 250) || podarchHashes.has(hash)) {
    throw Error('Invalid or duplicate Podarch photograph: ' + id);
  }
  podarchHashes.add(hash);
}
console.log('Verified ' + podarchPhotos.length + ' Podarch photographs and card derivatives.');

const volkarPhotoIds = [
  'concealed', 'visible', 'hit', 'ambush', 'banner', 'blades', 'chameleon', 'stress',
  'merciless', 'shield', 'collector', 'evasion', 'rampage', 'guerilla', 'self-destruct',
  'regenerative', 'alois-ultimate', 'dakota-ultimate',
  'hunt-visible', 'hunt-concealed', 'hunt-ambush', 'hunt-hit',
];
const volkarHashes = new Set();
for (const id of volkarPhotoIds) {
  const bytes = readFileSync(join('src/assets/play/photos/volkar', id + '.webp'));
  const [width, height] = konradWebpDimensions(bytes);
  const hash = createHash('sha256').update(bytes).digest('hex');
  if (width < 470 || height < 250 || volkarHashes.has(hash)) throw Error('Invalid or duplicate Volk’ar photograph: ' + id);
  if (id.startsWith('hunt-') && (width < 1440 || width / height < 2.8))
    throw Error('Invalid Volk’ar hunt panorama: ' + id);
  volkarHashes.add(hash);
}
console.log('Verified ' + volkarHashes.size + ' Volk’ar Play photographs, including the hunt panoramas.');

const pesadillaDirectory = 'src/assets/play/photos/pesadilla';
const pesadillaPhotos = JSON.parse(readFileSync(join(pesadillaDirectory, 'manifest.json'), 'utf8'));
const pesadillaFiles = readdirSync(pesadillaDirectory).filter(file => file.endsWith('.webp'));
const pesadillaHashes = new Set();
const patrolUpgrades = ['move-extra', 'attack-extra', 'saving', 'range', 'damage'];
if (pesadillaFiles.length !== 29 || Object.keys(pesadillaPhotos).length !== pesadillaFiles.length ||
    patrolUpgrades.some(id => !pesadillaFiles.includes('patrol-' + id + '.webp')))
  throw new Error('Pesadilla Verde is missing required Play photographs.');
for (const file of pesadillaFiles) {
  const photo = pesadillaPhotos[file.replace(/\.webp$/, '')];
  const data = readFileSync(join(pesadillaDirectory, file));
  const hash = createHash('sha256').update(data).digest('hex');
  const [width, height] = konradWebpDimensions(data);
  const wide = file.startsWith('patrol') || file.startsWith('huey-');
  if (wide && (width < 1440 || width / height < 2.4)) throw Error('Expected a banner composition: ' + file);
  if (photo?.size !== `${width}x${height}` || !photo?.source || photo.bytes !== data.length ||
      width > (wide ? 1600 : 960) || height > 640 || data.length > 160 * 1024 ||
      photo.sha256 !== hash || pesadillaHashes.has(hash))
    throw new Error('Invalid Pesadilla Verde photograph manifest entry: ' + file);
  pesadillaHashes.add(hash);
}
console.log('Verified all ' + pesadillaFiles.length + ' independent Pesadilla Verde Play photographs.');

const destinyDir = 'src/assets/play/photos/destiny';
const friends = ['rebel','bangs','glasses','cheerleader','varsity'];
const fatePhotos = friends.flatMap(id=>['base','limbo','saved','killed'].map(state=>id+'-'+state));
const destinyChoices = [...fatePhotos,'hourglass','paralysis','double'];
const destinyPhotos = ['banner','maw','paranoia','coaster','airplane','highway',...destinyChoices,...destinyChoices.map(id=>id+'-thumb')];
const destinyHashes = new Set();
for (const name of destinyPhotos) {
  const bytes = readFileSync(join(destinyDir,name+'.webp'));
  const [width,height] = konradWebpDimensions(bytes);
  const thumb = name.endsWith('-thumb');
  const hash = createHash('sha256').update(bytes).digest('hex');
  const [w,h]=thumb ? [420,420] : name==='banner' ? [1500,518] : [756,500];
  if (width!==w || height!==h || bytes.length>(thumb?64:160)*1024 || destinyHashes.has(hash))
    throw Error('Unexpected Destiny photograph or duplicate '+name);
  destinyHashes.add(hash);
}
console.log('Verified 29 Destiny photographs and 23 derivatives.');

const berithDir = 'src/assets/play/photos/berith';
const berithChoices = ['lamb','alive','rejecting','satanic','spiritual','earth','wants','legions','curse','blasphemy'];
const berithPhotos = ['banner','possessed','heavenly','hellish','expelled','restored','lost',
  'leave','hell','belong','exorcism','die','mother','liar','serpents','god','name','expel',
  'lindi-ultimate','rita-ultimate',...berithChoices,...berithChoices.map(id=>'thumbs/'+id)];
const berithHashes = new Set();
for (const name of berithPhotos) {
  const bytes = readFileSync(join(berithDir,name+'.webp'));
  const [width,height] = konradWebpDimensions(bytes);
  const thumb = name.startsWith('thumbs/');
  const hash = createHash('sha256').update(bytes).digest('hex');
  if (width!==(thumb?288:617) || height!==(thumb?162:408) || bytes.length>(thumb?24:96)*1024 || berithHashes.has(hash))
    throw Error('Invalid Berith asset or duplicate '+name);
  berithHashes.add(hash);
}
const trusted = JSON.parse(readFileSync('supabase/functions/_shared/openingReferenceManifest.ts','utf8').match(/ = (\{[\s\S]*\});/)[1]);
for (const name of ['Berith','Lindi','Rita']) {
  const slug=name.toLowerCase();
  const digest=createHash('sha256').update(readFileSync('supabase/reference-assets/'+slug+'.jpg')).digest('hex');
  if (trusted[name]?.sha256!==digest || trusted[name]?.path!==slug+'-'+digest.slice(0,16)+'.jpg')
    throw Error('Opening reference mismatch for '+name);
}
console.log('Verified 30 Berith photographs, 10 derivatives and three opening identities.');

const abbeyPhotos = new Set();
function checkAbbeyPhoto(file, width, height) {
  const bytes = readFileSync('src/assets/' + file + '.webp');
  const [w, h] = konradWebpDimensions(bytes);
  const hash = createHash('sha256').update(bytes).digest('hex');
  if (w !== width || h !== height || bytes.length > 160 * 1024 || abbeyPhotos.has(hash))
    throw Error('Invalid or duplicate Abbey photograph ' + file);
  abbeyPhotos.add(hash);
}
checkAbbeyPhoto('play/banners/larmes-abbey', 1024, 380);
for (const number of [1, 2, 3])
  checkAbbeyPhoto('loaders/film/l-armes-abbey/l-armes-abbey-0' + number, 606, 370);
for (const stage of [0, 1, 2, 3, 4])
  checkAbbeyPhoto('play/photos/abbey/malice-' + stage, 1106, 248);
for (const name of ['damian', 'quebecer', 'abbess'])
  for (const variant of ['', '-saved', '-killed'])
    checkAbbeyPhoto('play/photos/abbey/' + name + variant, 504, 330);
for (const id of ['mass','crocodile','chain','sins','greed','sloth','envy','wrath'])
  checkAbbeyPhoto('play/photos/abbey/' + id, 500, 370);
console.log('Verified 22 Abbey Play photographs, banner and three loader stills.');

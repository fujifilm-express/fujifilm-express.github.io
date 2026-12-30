// Idioma y descarga. Si GitHub no responde, los enlaces llevan a la página de versiones.
const english = document.documentElement.lang === 'en';
const text = english
  ? { version: 'Version', free: 'Free', end: '64-bit Windows · No administrator rights needed · In English and Spanish' }
  : { version: 'Versión', free: 'Gratis', end: 'Windows de 64 bits · Sin permisos de administrador · En español e inglés' };

// La portada está en español. En la primera visita, quien no lo tiene entre sus idiomas pasa a la versión en inglés; lo que se elija a mano manda.
const memory = { get: () => { try { return localStorage.getItem('lang'); } catch { return null; } }, set: (v) => { try { localStorage.setItem('lang', v); } catch { /* sin almacenamiento */ } } };
const wanted = memory.get() ?? (navigator.languages.some((l) => l.startsWith('es')) ? 'es' : 'en');
// Los buscadores no: tienen que poder leer las dos.
if (!english && wanted === 'en' && !/bot|crawl|spider/i.test(navigator.userAgent)) location.replace(`en/${location.hash}`);
const other = document.querySelector('[data-lang]');
other.addEventListener('click', () => { memory.set(other.dataset.lang); });

const API = 'https://api.github.com/repos/fujifilm-express/fujifilm-express-app/releases/latest';
async function latest() {
  const response = await fetch(API);
  if (!response.ok) return;
  const { tag_name: tag, assets } = await response.json();
  const find = (end) => assets.find((a) => a.name.endsWith(end));
  const setup = find('-setup.exe'), portable = find('-portable.zip');
  if (!setup) return;
  const size = `${Math.round(setup.size / 1e6)} MB`, version = tag.replace(/^v/, `${text.version} `);
  for (const a of document.querySelectorAll('[data-download]')) a.href = setup.browser_download_url;
  if (portable) document.querySelector('[data-portable]').href = portable.browser_download_url;
  document.querySelector('[data-version]').textContent = `${text.free} · ${version} · ${size}`;
  document.querySelector('[data-details]').textContent = `${version} · ${size} · ${text.end}`;
}
latest().catch(() => {});

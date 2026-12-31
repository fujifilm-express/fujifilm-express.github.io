// Idioma y descarga. Si GitHub no responde, los enlaces llevan a la página de versiones.
const english = document.documentElement.lang === 'en';
const text = english
  ? { version: 'Version', free: 'Free', get: 'Download for', all: 'Download', langs: 'in English and Spanish' }
  : { version: 'Versión', free: 'Gratis', get: 'Descargar para', all: 'Descargar', langs: 'en español e inglés' };

// La portada está en español. En la primera visita, quien no lo tiene entre sus idiomas pasa a la versión en inglés; lo que se elija a mano manda.
const memory = { get: () => { try { return localStorage.getItem('lang'); } catch { return null; } }, set: (v) => { try { localStorage.setItem('lang', v); } catch { /* sin almacenamiento */ } } };
const wanted = memory.get() ?? (navigator.languages.some((l) => l.startsWith('es')) ? 'es' : 'en');
// Los buscadores no: tienen que poder leer las dos.
if (!english && wanted === 'en' && !/bot|crawl|spider/i.test(navigator.userAgent)) location.replace(`en/${location.hash}`);
const other = document.querySelector('[data-lang]');
other.addEventListener('click', () => { memory.set(other.dataset.lang); });

// El botón grande es para el sistema de quien visita. Un móvil no puede instalarla: baja a ver las opciones.
const agent = navigator.userAgent;
const system = /android|iphone|ipad|mobile/i.test(agent) || (/mac/i.test(agent) && navigator.maxTouchPoints > 1) ? null
  : /windows/i.test(agent) ? 'windows' : /mac/i.test(agent) ? 'mac' : /linux/i.test(agent) ? 'linux' : null;
const names = { windows: 'Windows', mac: 'macOS', linux: 'Linux' };
const main = document.querySelector('[data-download]'), mine = system && document.querySelector(`[data-system="${system}"]`);
main.textContent = system ? `${text.get} ${names[system]}` : text.all;
// En Linux cada distribución usa un paquete: se elige abajo.
if (system !== 'windows') main.href = '#descargar';
mine?.classList.add('mine');

const API = 'https://api.github.com/repos/fujifilm-express/fujifilm-express-app/releases/latest';
async function latest() {
  const response = await fetch(API);
  if (!response.ok) return;
  const { tag_name: tag, assets } = await response.json();
  for (const a of document.querySelectorAll('[data-file]')) {
    const file = assets.find((x) => x.name.endsWith(a.dataset.file));
    if (!file) continue;
    a.href = file.browser_download_url;
    a.title = `${Math.round(file.size / 1e6)} MB`;
    if (system === 'windows' && a.dataset.file === '-setup.exe') main.href = a.href;
  }
  const version = tag.replace(/^v/, `${text.version} `);
  document.querySelector('[data-version]').textContent = `${text.free} · ${version}`;
  document.querySelector('[data-details]').textContent = `${version}. ${text.free}, ${text.langs}.`;
}
latest().catch(() => {});

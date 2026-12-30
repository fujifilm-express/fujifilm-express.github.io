// Enlaza el botón con el instalador de la última versión. Si GitHub no responde, los enlaces llevan a la página de versiones.
const API = 'https://api.github.com/repos/fujifilm-express/fujifilm-express-app/releases/latest';

async function latest() {
  const response = await fetch(API);
  if (!response.ok) return;
  const { tag_name: tag, assets } = await response.json();
  const find = (end) => assets.find((a) => a.name.endsWith(end));
  const setup = find('-setup.exe'), portable = find('-portable.zip');
  if (!setup) return;
  const size = `${Math.round(setup.size / 1e6)} MB`, version = tag.replace(/^v/, 'Versión ');
  for (const a of document.querySelectorAll('[data-download]')) a.href = setup.browser_download_url;
  if (portable) document.querySelector('[data-portable]').href = portable.browser_download_url;
  document.querySelector('[data-version]').textContent = `Gratis · ${version} · ${size}`;
  document.querySelector('[data-details]').textContent = `${version} · ${size} · Windows de 64 bits · Sin permisos de administrador`;
}
latest().catch(() => {});

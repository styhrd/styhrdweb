import seo from './seo.json';

export const base = (process.env.PUBLIC_URL || '').replace(/\/$/, '');

export const nav = [['/','Home','⌂'],['/experience','Experience','▤'],['/projects','Projects','◇'],['/stack','Stack','≡'],['/blog','Blog','✎'],['/credentials','Credentials','☆'],['/contact','Contact','↗']];

export const resume = `${base}/Resume - Caparas.pdf`;

export const linkedin = 'https://www.linkedin.com/in/juan-miguel-caparas-183210243/';

export const email = 'mailto:juanmiguelcaparas76@gmail.com';

const internalPaths = Object.fromEntries(Object.entries(seo.aliases).map(([oldPath, newPath]) => [newPath, oldPath]));

export const publicPath = path => {
  const normalized = path.replace(/\/+$/, '') || '/';
  return seo.aliases[normalized] || normalized;
};

export const route = () => {
  const raw = window.location.hash.startsWith('#/') ? window.location.hash.slice(1).split('?')[0] : window.location.pathname;
  const canonical = publicPath(raw);
  return internalPaths[canonical] || canonical;
};

export const link = publicPath;

export function normalizeLocation() {
  const legacy = window.location.hash.startsWith('#/');
  const current = window.location.pathname;
  const [legacyPath, legacyQuery] = legacy ? window.location.hash.slice(1).split('?') : ['', ''];
  const canonical = publicPath(legacy ? legacyPath : current);
  if (legacy || current !== canonical) {
    window.history.replaceState(window.history.state, '', canonical + (legacy && legacyQuery ? '?' + legacyQuery : window.location.search) + (legacy ? '' : window.location.hash));
  }
}

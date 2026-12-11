import settings from './seo.json';
import { publicPath } from './site';

export function applySEO(path) {
  const canonical = publicPath(path);
  const page = settings.pages[canonical] || { title: 'Page not found | Miguel Caparas', description: 'This page does not exist.', noindex: true };
  const url = settings.origin + canonical;
  const image = settings.origin + settings.image;
  document.title = page.title;
  const profile = document.head.querySelector('script[data-portfolio-profile]');
  if (canonical !== '/') { if (profile) profile.remove(); }
  else if (!profile) {
    const tag = document.createElement('script');
    tag.type = 'application/ld+json'; tag.setAttribute('data-portfolio-profile', '');
    tag.textContent = JSON.stringify({'@context':'https://schema.org','@type':'ProfilePage',url,mainEntity:{'@type':'Person',name:'Miguel Caparas',url,jobTitle:'IT Manager',sameAs:['https://www.linkedin.com/in/juan-miguel-caparas-183210243/']}});
    document.head.appendChild(tag);
  }
  const meta = (attribute, key, value) => {
    let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
    if (!tag) { tag = document.createElement('meta'); tag.setAttribute(attribute, key); document.head.appendChild(tag); }
    tag.setAttribute('content', value);
  };
  const socialTitle = page.socialTitle || page.title;
  meta('name', 'description', page.description);
  meta('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow');
  for (const [key, value] of Object.entries({ title: socialTitle, description: page.description, url, image })) meta('property', `og:${key}`, value);
  for (const [key, value] of Object.entries({ title: socialTitle, description: page.description, image })) meta('name', `twitter:${key}`, value);
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
  link.href = url;
}
applySEO.isPage = path => Object.prototype.hasOwnProperty.call(settings.pages, publicPath(path));

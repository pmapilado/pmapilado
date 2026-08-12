import { useEffect } from 'react';
import { siteConfig } from '../../data/site.js';

// Sets document.title and key meta tags for the current page. No external
// dependency needed — just direct, small DOM updates via useEffect. Pass
// title/description/image per page; anything omitted falls back to the
// site-wide defaults in data/site.js.
export default function SEO({ title, description, image }) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${siteConfig.shortTitle}` : siteConfig.title;
    document.title = fullTitle;

    const desc = description || siteConfig.defaultDescription;
    const ogImage = image || siteConfig.defaultOgImage;

    setMetaByName('description', desc);
    setMetaByProperty('og:title', fullTitle);
    setMetaByProperty('og:description', desc);
    setMetaByProperty('og:image', ogImage);
    setMetaByProperty('og:type', 'website');
  }, [title, description, image]);

  return null;
}

function setMetaByName(name, content) {
  let tag = document.head.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setMetaByProperty(property, content) {
  let tag = document.head.querySelector(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('property', property);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

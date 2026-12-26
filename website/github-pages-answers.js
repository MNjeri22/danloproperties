const contact = { title: 'Contact Danlo', url: '/contact/' };
const catalogue = { title: 'Browse properties', url: '/properties/' };
const visit = { title: 'Book a site visit', url: '/contact/?inquiry=visit' };
const unknown = 'I couldn’t find an answer to that in the published site guides. Use Contact Danlo in this widget to ask the team by email or WhatsApp.';
const tagNames = new Map([['new', 'New'], ['offer', 'Offer'], ['sold-out', 'Sold Out']]);
const categories = [
  ['agricultural', /\b(?:agricultur\w*|farm\w*|horticulture|livestock)\b/],
  ['industrial', /\b(?:industr\w*|warehous\w*|manufactur\w*|logistics)\b/],
  ['institutional', /\b(?:institution\w*|school\w*|college\w*|campus\w*)\b/],
  ['commercial', /\b(?:commercial|retail|shopping|mixed.use)\b/],
  ['residential', /\b(?:residential|houses?|homes?|housing|apartments?|townhouses?)\b/]
];
const generic = new Set('a an are at about acres acre amount any be can cost could danlo do does for have how i in is land listing me of on parcel plot price property show size tell the this to want what which where you your'.split(' '));

function answer(text, ...sources) {
  return { answer: text, sources };
}

function words(text) {
  return new Set((text.toLowerCase().match(/[a-z]+|\d+(?:\.\d+)?/g) || []).filter(word => !generic.has(word)));
}

async function readPage(path) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(path, { cache: 'no-cache', signal: controller.signal });
    if (!response.ok) throw new Error('Published page is unavailable');
    return await response.text();
  } finally {
    clearTimeout(timeout);
  }
}

function declaration(text, name, opening, closing) {
  const start = text.indexOf('const ' + name + ' = ' + opening);
  if (start < 0) throw new Error('Catalogue data is unavailable');
  const openingIndex = text.indexOf(opening, start);
  const end = text.indexOf('\n' + closing + ';', openingIndex);
  if (end < 0) throw new Error('Catalogue data is unavailable');
  return JSON.parse(text.slice(openingIndex, end + 2));
}

async function loadCatalogue() {
  const [data, statuses] = await Promise.all([
    readPage('/assets/land-data.js'),
    readPage('/assets/listing-statuses.json').then(JSON.parse).catch(() => ({}))
  ]);
  const listings = declaration(data, 'landInventory', '[', ']').filter(item => /^[a-z0-9-]+\.html$/.test(item.url));
  const groups = declaration(data, 'landCategories', '{', '}');
  return { listings, groups, statuses };
}

async function excerpts(path, selector, limit = 2) {
  const page = new DOMParser().parseFromString(await readPage(path.split('#')[0]), 'text/html');
  return [...page.querySelectorAll(selector)].slice(0, limit).map(node => node.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

async function pageAnswer(path, title, selector, limit) {
  const source = { title, url: path };
  try {
    const content = await excerpts(path, selector, limit);
    if (content.length) return answer(content.join('\n\n'), source);
  } catch {
    return answer('Open the guide or ask Danlo for more information.', source, contact);
  }
  return answer('You can find more information on this page.', source, contact);
}

function sizeOf(item) {
  return item.sizeLabel || (item.acres == null ? '' : item.acres + (item.acres === 1 ? ' acre' : ' acres'));
}

function askingPrice(item) {
  if (item.price == null) return 'Price on enquiry';
  const amount = item.price < 1 ? Math.round(item.price * 1_000_000).toLocaleString('en-KE') : item.price + ' million';
  const basis = { acre: ' per acre', plot: ' per plot', total: ' total' };
  return 'KSh ' + amount + basis[item.priceBasis || 'acre'];
}

function propertySource(item) {
  return { title: item.title + (sizeOf(item) ? ' · ' + sizeOf(item) : ''), url: '/' + item.url };
}

function describe(item, tag) {
  return [item.title, sizeOf(item), askingPrice(item), tagNames.get(tag)].filter(Boolean).join(' · ');
}

function listingMatches(listings, query, path) {
  const terms = words(query);
  const contextual = /\b(?:this|it|price|cost|size|acreage|acres?|visit|property|parcel|listing|map|access|title|road|utilities|water|power|electricity|drainage|surroundings?|zoning|tenure|freehold|leasehold|asking|details|available)\b/.test(query);
  return listings.map(item => {
    const title = words([item.title, item.area, sizeOf(item), item.url.replace(/\.html$/, '')].join(' '));
    let score = contextual && '/' + item.url === path ? 1 : 0;
    for (const term of terms) {
      if (title.has(term)) score += /^\d/.test(term) ? 3 : 4;
    }
    return { item, score };
  }).filter(match => match.score > 0).sort((a, b) => b.score - a.score);
}

async function propertyAnswer(item, query, tags) {
  const source = propertySource(item);
  const booking = { title: 'Book a visit for this property', url: visit.url + '&property=' + encodeURIComponent(item.id) };
  if (/\b(?:visit|viewing|tour|see it|schedule|appointment)\b/.test(query)) {
    return answer('Choose a preferred date and time on the site-visit form. Danlo will confirm availability and the meeting point.', booking, source);
  }

  const priceQuestion = /\b(?:price|cost|asking|how much|acreage|size|how (?:many|big))\b/.test(query);
  const detail = priceQuestion ? null : query.match(/\b(?:water|power|electricity|drainage|zoning|tenure|freehold|leasehold|title|access|surroundings?|utilities|maps?|directions?)\b/);
  if (detail) {
    try {
      const lines = await excerpts(source.url, '.property-content > .property-points > li, .property-context > p', 12);
      const keyword = detail[0];
      const terms = /maps?|directions?|surroundings?/.test(keyword) ? /access|road|route|frontage/i : new RegExp('\\b' + keyword + '\\b', 'i');
      const matched = lines.filter(line => terms.test(line)).slice(0, 2);
      if (matched.length) return answer(matched.join('\n\n'), source, booking);
    } catch {}
    return answer('Check the listing or ask Danlo to confirm that detail for ' + item.title + '.', source, booking);
  }

  const summary = describe(item, tags[item.url]);
  return answer(summary + (item.description ? '\n\n' + item.description : ''), source, booking);
}

export async function findDanloAnswer(question, path = location.pathname) {
  const query = question.toLowerCase().trim();
  if (/\b(?:weather|recipes?|football|sporting results|stock tips)\b/.test(query)) return answer(unknown, contact, catalogue);
  if (/\b(?:due diligence|title search|official search|check before buying|verify ownership|verify (?:the )?title)\b/.test(query)) {
    return pageAnswer('/articles/#due-diligence', 'Due diligence checklist', '#due-diligence li', 2);
  }
  if (/\b(?:transfer|stamp duty|land control board|registration|ownership and transfer)\b/.test(query)) {
    return pageAnswer('/articles/#ownership-and-transfer', 'Ownership and transfer guide', '#ownership-and-transfer p:not(.article-source), #ownership-and-transfer li', 2);
  }
  if (/\b(?:buy(?:ing)? land|make an offer|what should i check|buying guide)\b/.test(query)) {
    return pageAnswer('/articles/#buying-land', 'From shortlist to offer', '#buying-land p:not(.article-source), #buying-land li', 2);
  }
  if (/\b(?:mission|vision|core values|philosophy|founder|ceo|team|who (?:runs|leads|owns)|who (?:is|are) danlo|about (?:you|danlo)|daniel kaunga|mark kyalo|mercy njeri|jane njuhi)\b/.test(query)) {
    const selector = /mission/.test(query) ? '#company-mission-title + p'
      : /vision/.test(query) ? '#company-vision-title + p'
      : /values/.test(query) ? '.company-values-grid h3'
      : /philosophy/.test(query) ? '.company-philosophy p'
      : /\b(?:team|founder|ceo|runs|leads|owns|daniel kaunga|mark kyalo|mercy njeri|jane njuhi)\b/.test(query) ? '.company-profile-copy > p'
      : '.company-hero-copy p';
    if (/\b(?:mark kyalo|mercy njeri|jane njuhi)\b/.test(query)) {
      const name = query.match(/mark kyalo|mercy njeri|jane njuhi/)[0];
      const people = await excerpts('/about-us/', selector, 4).catch(() => []);
      const bio = people.find(text => text.toLowerCase().includes(name));
      if (bio) return answer(bio, { title: 'Our team', url: '/about-us/#team' });
    }
    return pageAnswer('/about-us/', 'About Danlo Properties', selector, /values/.test(query) ? 9 : 1);
  }
  if (/\b(?:contact|whatsapp|email|phone|call|office|where (?:are|is) danlo)\b/.test(query)) {
    return answer('Call or WhatsApp Danlo on +254 726 892 581, or email danlopropertiesltd@gmail.com. The team is based in Kitengela, Kajiado.', contact);
  }
  if (/\b(?:diaspora|international invest\w*|foreign invest\w*|overseas)\b/.test(query)) {
    return pageAnswer('/international-investors/', 'International investor opportunities', 'main p');
  }
  if (/\b(?:sacco\w*|institutional investor\w*)\b/.test(query)) {
    return pageAnswer('/institutional-investors/', 'SACCO and institutional opportunities', 'main p');
  }
  if (/\b(?:services|what does danlo do)\b/.test(query)) {
    return pageAnswer('/services/', 'Danlo’s services', 'main h3, main p');
  }

  const isVisit = /\b(?:book|arrange|schedule|site visit|viewing|tour|appointment)\b/.test(query);
  const onListing = /^\/[a-z0-9-]+\.html$/.test(path);
  if (isVisit && !onListing) {
    return answer('Choose “Arrange a site visit” on the contact form, then select the property and your preferred date and time. Danlo will confirm availability and the meeting point.', visit, { title: 'Danlo’s services', url: '/services/' });
  }

  const tag = /\b(?:sold[ -]out|sold)\b/.test(query) ? 'sold-out'
    : /\b(?:on offer|offers|special offer)\b/.test(query) ? 'offer'
    : /\b(?:new|latest|recently added)\b/.test(query) ? 'new' : '';
  const category = categories.find(([, pattern]) => pattern.test(query))?.[0];
  const { listings, groups, statuses } = await loadCatalogue();
  const candidates = category
    ? listings.filter(item => '/' + item.url === path || groups[item.id]?.includes(category))
    : listings;
  const matches = listingMatches(candidates, query, path);
  const first = matches[0];
  const unique = first && first.score > (matches[1]?.score || 0);
  const specificTag = unique && (first.score > 1 || /\b(?:this|that|it)\b/.test(query));

  if (tag && !specificTag) {
    const tagged = listings.filter(item => statuses[item.url] === tag);
    if (!tagged.length) return answer('The catalogue currently shows no listings tagged ' + tagNames.get(tag) + '.', catalogue, contact);
    const visible = tagged.slice(0, 4);
    return answer(visible.map(item => describe(item, tag)).join('\n'), ...visible.map(propertySource), catalogue);
  }

  if (unique) {
    if (tag) {
      const marked = tagNames.get(statuses[first.item.url]);
      return answer(marked ? 'Danlo’s catalogue displays the ' + marked + ' tag on this listing. Ask Danlo to confirm current availability.'
        : 'Ask Danlo to confirm current availability for this listing.', propertySource(first.item), contact);
    }
    return propertyAnswer(first.item, query, statuses);
  }
  if (matches.length > 1) {
    const relevant = matches.filter(match => match.score === first.score).slice(0, 4).map(match => match.item);
    return answer('These listings match your question. Choose one to see the details.\n\n' + relevant.map(item => describe(item, statuses[item.url])).join('\n'),
      ...relevant.map(propertySource));
  }
  if (category) {
    const examples = listings.filter(item => groups[item.id]?.includes(category)).slice(0, 3);
    return answer('Browse Danlo’s ' + category + ' listings.' + (examples.length ? '\n\n' + examples.map(item => describe(item, statuses[item.url])).join('\n') : ''),
      { title: 'Browse ' + category + ' land', url: '/properties/?category=' + category }, ...examples.map(propertySource));
  }
  if (isVisit) return answer('Select a property and your preferred date and time on the site-visit form. Danlo will confirm the arrangements.', visit, contact);
  if (/\b(?:land|listings?|properties|plots?|prices?|available)\b/.test(query)) {
    return answer('The catalogue includes asking prices, acreage and location filters. Try asking about a specific listing or location.', catalogue, contact);
  }
  return answer(unknown, contact, catalogue);
}

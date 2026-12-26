const landInventory = [
  {"id": "kitanga1-75", "area": "Mua Hills, Machakos", "title": "Nairobi-facing land, Kitanga", "acres": 1.75, "price": 8, "priceBasis": "acre", "url": "mua-hills-kitanga-1-75-acres.html", "description": "A 1.75-acre parcel in Kitanga, Mua Hills, overlooking Nairobi and about 200 metres from the tarmac road.", "tags": ["Overlooks Nairobi", "About 200 m from tarmac"], "details": ["1.75 acres in Kitanga, Mua Hills, Machakos County.", "The property overlooks Nairobi.", "The parcel is about 200 metres from the tarmac road."], "negotiable": false, "image": "assets/concept-family-home.webp", "imageAlt": "Contemporary family home with landscaped gardens", "imageWidth": 619, "imageHeight": 417, "sizeLabel": "1.75 acres", "surroundings": "This Nairobi-facing parcel is in the Kitanga area of Mua Hills. The listed access distance is about 200 metres from the tarmac road."},
  {"id": "kitanga1", "area": "Mua Hills, Machakos", "title": "Tarmac-front land, Kitanga", "acres": 1, "price": 8, "priceBasis": "acre", "url": "mua-hills-kitanga-1-acre.html", "description": "A one-acre parcel in Kitanga, Mua Hills, directly fronting the tarmac road and overlooking Machakos town.", "tags": ["Tarmac frontage", "Overlooks Machakos town"], "details": ["One acre in Kitanga, Mua Hills, Machakos County.", "The parcel fronts the tarmac road directly.", "The property overlooks Machakos town."], "negotiable": false, "image": "assets/concept-premium-townhouses.webp", "imageAlt": "Contemporary townhouses along a leafy lane", "imageWidth": 619, "imageHeight": 417, "sizeLabel": "1 acre", "surroundings": "The site overlooks Machakos town from the Kitanga area of Mua Hills and sits directly along the tarmac road."},
  {"id": "kitanga2", "area": "Mua Hills, Machakos", "title": "Machakos-facing land, Kitanga", "acres": 2, "price": 8, "priceBasis": "acre", "url": "mua-hills-kitanga-2-acres.html", "description": "A two-acre parcel in Kitanga, Mua Hills, overlooking Machakos and about 200–300 metres from the tarmac road.", "tags": ["Overlooks Machakos", "About 200–300 m from tarmac"], "details": ["Two acres in Kitanga, Mua Hills, Machakos County.", "The property overlooks Machakos.", "The parcel is about 200–300 metres from the tarmac road."], "negotiable": false, "image": "assets/concept-family-home.webp", "imageAlt": "Contemporary family home with landscaped gardens", "imageWidth": 619, "imageHeight": 417, "sizeLabel": "2 acres", "surroundings": "This parcel looks toward Machakos from the Kitanga area of Mua Hills. The listed distance to the tarmac road is about 200–300 metres."},
  {"id": "kyasila4-7", "area": "Mua Hills, Machakos", "title": "Land in Kyasila, Mua Hills", "acres": 11, "price": 4.5, "priceBasis": "acre", "url": "mua-hills-kyasila-4-and-7-acres.html", "description": "A 4-acre parcel and a 7-acre parcel in Kyasila, Mua Hills, Machakos County, listed at KSh 4.5 million per acre.", "tags": ["4-acre and 7-acre parcels", "11 acres combined"], "details": ["The listing covers a 4-acre parcel and a 7-acre parcel, measuring 11 acres combined.", "The asking price is KSh 4.5 million per acre."], "negotiable": false, "image": "assets/concept-gated-estate.webp", "imageAlt": "Aerial view of detached homes in a gated community", "imageWidth": 764, "imageHeight": 508, "sizeLabel": "4 + 7 acres", "surroundings": "The parcels are in Kyasila within the wider Mua Hills area of Machakos County. Danlo can confirm the access route to each parcel for your visit."},
  {"id": "kinanie85", "area": "Kinanie / Mavoko", "title": "Mutungoni Road, Kinanie", "acres": 85, "price": 6, "description": "An 85-acre holding in two 42.5-acre blocks on Mutungoni Road, Kinanie. Consider a phased industrial or mixed-use development in the wider Athi River corridor.", "details": ["Two 42.5-acre blocks, totalling 85 acres.", "Mutungoni Road, Kinanie, in Mavoko.", "KSh 6 million per acre, or KSh 510 million for the full holding."], "tags": ["Two 42.5-acre blocks", "Athi River corridor"], "negotiable": false, "url": "mutungoni-road-kinanie-85-acres.html", "image": "assets/landscapes/open-track.webp", "imageAlt": "Open grassland with a rural dirt track", "imageWidth": 1400, "imageHeight": 933, "total": 510, "surroundings": "The parcel is along Mutungoni Road in Kinanie. The wider Mavoko area includes manufacturers, logistics operators, and residential communities. Check truck access, nearby land uses and power capacity during a visit."},
  {"id": "lukenya92", "area": "Lukenya", "title": "Muthwani Road, Lukenya", "acres": 92, "price": 4, "description": "A 92-acre holding near Muthwani Road, assembled under three titles. Explore space for manufacturing or distribution, or a phased development.", "details": ["Near Kusyombunguo Hotel in the Muthwani Road area, off the Mombasa Road corridor.", "The property particulars place the land about 200 metres from Muthwani Road. Confirm the access route and road condition during the visit.", "The 40-, 42- and 10-acre components are reported under three titles with one owner.", "KSh 4 million per acre, or KSh 368 million for the full holding."], "tags": ["3 titles", "One owner"], "negotiable": false, "url": "muthwani-road-lukenya-92-acres.html", "image": "assets/landscapes/grassland.webp", "imageAlt": "Rolling grassland with scattered shrubs", "imageWidth": 1400, "imageHeight": 930, "total": 368, "surroundings": "The site is in the Lukenya area near Kusyombunguo Hotel and the Muthwani Road corridor off Mombasa Road. Inspect the last stretch of access and assess drainage and utility capacity at the site."},
  {"id": "lukenya29", "area": "Lukenya", "title": "Near Kusyombunguo Hotel", "acres": 29, "price": 3.8, "description": "29 acres near Kusyombunguo Hotel along Muthwani Road, approximately 200 metres from the road under construction for tarmacking. KSh 3.8 million per acre.", "details": ["Near Kusyombunguo Hotel along Muthwani Road, after Simba Cement / Golden Africa off Mombasa Road.", "Approximately 200 metres from the road currently under construction for tarmacking.", "Land size: 29 acres. Asking price: KSh 3.8 million per acre.", "The vendor reports development activity by Asian and Chinese investors in the surrounding area."], "tags": ["Muthwani Road", "200 m from road"], "negotiable": false, "url": "near-kusyombunguo-hotel-29-acres.html", "image": "assets/landscapes/winding-track.webp", "imageAlt": "A winding earthen track through open countryside", "imageWidth": 1400, "imageHeight": 933, "surroundings": "The property is near Kusyombunguo Hotel in the Muthwani Road area. Visit the site to see the approach from Mombasa Road and check road condition, utilities and neighbouring uses."},
  {"id": "lukenya50", "area": "Lukenya", "title": "Road-front land, Muthwani Road", "acres": 50, "price": 4, "description": "50 acres touching Muthwani Road near Kusyombunguo Hotel, Lukenya. A separate road-front offering at KSh 4 million per acre.", "details": ["Near Kusyombunguo Hotel along Muthwani Road, after Simba Cement / Golden Africa off Mombasa Road.", "Land size: 50 acres, touching Muthwani Road.", "Separate road-front offerings of 50, 100, and 150 acres are available at KSh 4 million per acre.", "The road is currently under construction for tarmacking.", "The vendor reports development activity by Asian and Chinese investors in the surrounding area."], "tags": ["Road frontage", "Large acreage"], "negotiable": false, "url": "road-front-land-muthwani-road-50-acres.html", "image": "assets/landscapes/golden-acacia.webp", "imageAlt": "Golden grassland with a solitary acacia tree", "imageWidth": 1400, "imageHeight": 911, "surroundings": "The 50-acre offering fronts Muthwani Road near Kusyombunguo Hotel. Review entrance design, road condition and the turning space needed for a logistics operation."},
  {"id": "lukenya100", "area": "Lukenya", "title": "Road-front land, Muthwani Road", "acres": 100, "price": 4, "description": "100 acres touching Muthwani Road near Kusyombunguo Hotel, Lukenya. A separate road-front offering at KSh 4 million per acre.", "details": ["Near Kusyombunguo Hotel along Muthwani Road, after Simba Cement / Golden Africa off Mombasa Road.", "Land size: 100 acres, touching Muthwani Road.", "Separate road-front offerings of 50, 100, and 150 acres are available at KSh 4 million per acre.", "The road is currently under construction for tarmacking.", "The vendor reports development activity by Asian and Chinese investors in the surrounding area."], "tags": ["Road frontage", "Large acreage"], "negotiable": false, "url": "road-front-land-muthwani-road-100-acres.html", "image": "assets/landscapes/open-country.webp", "imageAlt": "Open countryside beneath a blue sky", "imageWidth": 1400, "imageHeight": 1050, "surroundings": "The 100-acre offering fronts Muthwani Road in the Lukenya corridor. A site visit can help you assess truck access, drainage and utility capacity for a larger operation."},
  {"id": "lukenya150", "area": "Lukenya", "title": "Road-front land, Muthwani Road", "acres": 150, "price": 4, "description": "150 acres touching Muthwani Road near Kusyombunguo Hotel, Lukenya. A separate road-front offering at KSh 4 million per acre.", "details": ["Near Kusyombunguo Hotel along Muthwani Road, after Simba Cement / Golden Africa off Mombasa Road.", "Land size: 150 acres, touching Muthwani Road.", "Separate road-front offerings of 50, 100, and 150 acres are available at KSh 4 million per acre.", "The road is currently under construction for tarmacking.", "The vendor reports development activity by Asian and Chinese investors in the surrounding area."], "tags": ["Road frontage", "Large acreage"], "negotiable": false, "url": "road-front-land-muthwani-road-150-acres.html", "image": "assets/landscapes/hill-country.webp", "imageAlt": "An open valley and rolling hills", "imageWidth": 1400, "imageHeight": 932, "surroundings": "The 150-acre offering fronts Muthwani Road near Kusyombunguo Hotel. Walk the frontage and confirm possible entrances, drainage and utility service for phased development."},
  {"id": "acacia20", "area": "Kitengela", "title": "Acacia, Kitengela", "acres": 20, "price": 14, "description": "Twenty acres in Acacia, Kitengela, about 3.5 kilometres from Namanga Highway. Explore townhouses, an estate, or a phased housing project.", "details": ["Twenty acres in Acacia, Kitengela.", "Approximately 3.5 kilometres from Namanga Highway.", "KSh 14 million per acre, or KSh 280 million for the full parcel."], "tags": ["Acacia", "3.5 km from highway"], "negotiable": false, "url": "acacia-kitengela-20-acres.html", "image": "assets/landscapes/acacia-track.webp", "imageAlt": "A rural track between acacia trees", "imageWidth": 1400, "imageHeight": 933, "total": 280, "surroundings": "Acacia is in the Kitengela area. The property particulars place this site about 3.5 kilometres from Namanga Highway. Check the approach road and the routes to schools, shops and other services during the visit."},
  {"id": "karen1-9", "area": "Karen", "title": "Dagoreti Road, Karen", "acres": 2, "price": 85, "description": "Two acres fronting Dagoreti Road in Karen. Explore a premium residential development, boutique hospitality, or a wellness concept.", "details": ["Two acres fronting Dagoreti Road, Karen.", "KSh 85 million per acre, or KSh 170 million for the full parcel."], "tags": ["Road frontage", "Karen"], "negotiable": false, "url": "dagoreti-road-karen-2-acres.html", "image": "assets/landscapes/tree-meadow.webp", "imageAlt": "A green meadow framed by broad-canopied trees", "imageWidth": 1400, "imageHeight": 933, "total": 170, "surroundings": "The parcel fronts Dagoreti Road in Karen. Assess neighbouring development, access, and the applicable density or change-of-use requirements for a townhouse, hospitality, or wellness proposal."},
  {"id": "kinanie40", "area": "Kinanie / Mavoko", "title": "Land near Kinanie Market", "acres": 40, "price": 6, "description": "A 40-acre parcel off Kinanie Market, approximately 1.5–2 km from the tarmac road.", "details": ["Off Kinanie Market in the Kinanie / Kamulu corridor.", "Red soil and panoramic views toward Nairobi.", "Subdivision or institutional use may be considered, subject to suitability and approvals."], "tags": ["Red soil", "Institutional potential"], "negotiable": false, "url": "land-near-kinanie-market-40-acres.html", "image": "assets/landscapes/field-green.webp", "imageAlt": "A green agricultural field with a solitary tree", "imageWidth": 1400, "imageHeight": 886, "surroundings": "The parcel is off Kinanie Market in the Kinanie–Kamulu area. The particulars place it about 1.5–2 kilometres from the tarmac road and describe red soil. Verify all-weather access and service connections."},
  {"id": "kinanie21", "area": "Kinanie / Mavoko", "title": "Kinanie / Kamulu corridor", "acres": 21, "price": 5.5, "description": "A mid-sized 21-acre parcel within the Kinanie / Kamulu corridor.", "details": ["Potential uses noted include private schools, colleges, or a medium-sized industrial park, subject to suitability and approvals.", "Contact Danlo to confirm precise location, access, and title details."], "tags": ["21 acres", "Institutional potential"], "negotiable": false, "url": "kinanie-kamulu-corridor-21-acres.html", "image": "assets/landscapes/tree-plain.webp", "imageAlt": "A dry grassy plain with scattered trees and distant mountains", "imageWidth": 1400, "imageHeight": 886, "surroundings": "The property is in the wider Kinanie–Kamulu corridor. For a school or college proposal, check the exact approach, safe drop-off space, transport links, and neighbouring land uses."},
  {"id": "lukenya200", "area": "Lukenya", "title": "Muthwani Road, Lukenya", "acres": 200, "price": 4, "description": "A 200-acre landholding along Muthwani Road with room to plan an industrial campus, an institutional estate, or a phased development.", "details": ["Along Muthwani Road in the Lukenya School–Kusyombunguo Hotel corridor.", "Reported leasehold tenure. Request the title particulars and confirm the remaining lease term.", "KSh 4 million per acre, or KSh 800 million for the full holding."], "tags": ["Leasehold", "Large acreage"], "negotiable": false, "url": "lukenya-schoolkusyombunguo-corridor-200-acres.html", "image": "assets/landscapes/evening-trees.webp", "imageAlt": "Tree-lined countryside in warm evening light", "imageWidth": 1400, "imageHeight": 933, "total": 800, "surroundings": "The site is in the Muthwani Road corridor between the Lukenya School and Kusyombunguo Hotel area. Check the road connection, adjoining land uses, and options for servicing the acreage in phases."},
  {"id": "konza10", "area": "Konza / Malili", "title": "Kautandini Junction, Ulu Road", "acres": 10, "price": 22, "description": "10 acres approximately 2 kilometres from Mombasa Road along Ulu Road towards Petro City.", "details": ["Located in the Konza / Malili area near Kautandini Junction.", "Approximately 2 km from Mombasa Road along Ulu Road towards Petro City.", "Proximity to Konza Technopolis and Petro City."], "tags": ["Ulu Road", "Konza / Malili"], "negotiable": false, "url": "kautandini-junction-ulu-road-10-acres.html", "image": "assets/machakos.jpg", "imageAlt": "A winding road through cultivated Kenyan countryside", "imageWidth": 1280, "imageHeight": 720, "surroundings": "The property is in the Konza–Malili area near Kautandini Junction, about 2 kilometres from Mombasa Road according to the particulars. Confirm the Ulu Road approach and any site-specific infrastructure."},
  {"id": "konza7-8", "area": "Konza / Malili", "title": "Ulu Road towards Petro City", "acres": 7.8, "price": 18, "description": "7.8 acres approximately 1.5 kilometres from Mombasa Road along Ulu Road towards Petro City.", "details": ["Located in the Konza / Malili area near Kautandini Junction.", "Approximately 1.5 km from Mombasa Road along Ulu Road towards Petro City."], "tags": ["Ulu Road", "7.8 acres"], "negotiable": false, "url": "ulu-road-towards-petro-city-7-8-acres.html", "image": "assets/landscapes/green-hills.webp", "imageAlt": "A grassy hillside with mountains beyond", "imageWidth": 1400, "imageHeight": 2100, "surroundings": "The site is along the Ulu Road route toward Petro City, about 1.5 kilometres from Mombasa Road according to the particulars. Check last-mile access and whether services reach the parcel."},
  {"id": "kimana60", "area": "Kimana", "title": "Freehold agricultural land, Kimana", "acres": 60, "price": 0.5, "total": 30, "url": "kimana-60-acres.html", "description": "Sixty acres of freehold agricultural land for farming, horticulture, livestock, or a long-term land holding in Kimana.", "tags": ["Freehold agricultural land", "60 acres"], "details": ["Freehold agricultural land, as supplied in the property particulars.", "KSh 500,000 per acre, or KSh 30 million for the full holding.", "Ask for the survey plan and check title, water rights, and land-use restrictions before committing."], "negotiable": false, "image": "assets/concept-agriculture.webp", "imageAlt": "Cultivated rows and scattered acacias in an East African agricultural landscape", "imageWidth": 619, "imageHeight": 417, "surroundings": "Kimana is in the wider Amboseli landscape, where farming, grazing and wildlife conservation share the surrounding area. Confirm the parcel boundaries, lawful water access and any wetland or wildlife-corridor constraints."},
  {"id": "ruai18", "area": "Ruai", "title": "Residential plots, Ruai", "acres": null, "sizeLabel": "18 plots", "numberLabel": "18", "unitLabel": "plots", "price": 2, "priceBasis": "plot", "total": 36, "url": "ruai-18-residential-plots.html", "description": "Eighteen residential plots in Ruai. Enquire about an individual plot for a family home or a bulk purchase for a housing project.", "tags": ["Individual or bulk enquiry", "Residential plots"], "details": ["Eighteen plots with an asking price of KSh 2 million each.", "KSh 36 million for all 18 plots.", "Request the individual plot dimensions, access details and title information."], "negotiable": false, "image": "assets/concept-family-home.webp", "imageAlt": "A single-storey Kenyan-style family home set in a garden", "imageWidth": 619, "imageHeight": 417, "surroundings": "Ruai is in eastern Nairobi along the Kangundo Road corridor. Ask which access road serves each plot and compare the available utilities, drainage, and routes to shops and schools."},
  {"id": "syokimau100", "area": "Syokimau", "title": "Residential plot, Syokimau", "acres": null, "sizeLabel": "100 × 100 plot", "numberLabel": "100 × 100", "unitLabel": "plot", "price": null, "url": "syokimau-100-by-100-plot.html", "description": "A 100 × 100 plot in Syokimau for buyers considering a family home or a small residential development.", "tags": ["Homebuilding opportunity", "Price on enquiry"], "details": ["Listed dimensions are 100 × 100. Ask Danlo to confirm the measurement units and survey particulars.", "Enquire for the asking price, exact location, and access details."], "negotiable": false, "image": "assets/concept-family-home.webp", "imageAlt": "A single-storey Kenyan-style family home set in a garden", "imageWidth": 619, "imageHeight": 417, "surroundings": "Syokimau is part of the wider Mavoko area. Ask for the estate and road names so you can assess the plot’s immediate neighbourhood, utilities and transport connections."},
  {"id": "kinanie5", "area": "Kinanie / Mavoko", "title": "Commercial development land, Kinanie", "acres": 5, "price": null, "url": "kinanie-5-acres.html", "description": "Five acres in the Kinanie–Athi River corridor for businesses exploring warehousing, light manufacturing, storage, or a commercial yard.", "tags": ["Small industrial holding", "Price on enquiry"], "details": ["Five acres in the wider Kinanie–Athi River corridor.", "Enquire for the asking price, road access and exact parcel location."], "negotiable": false, "image": "assets/concept-industrial-campus.webp", "imageAlt": "A warehouse with loading bays and a truck in a dry landscape", "imageWidth": 619, "imageHeight": 417, "surroundings": "Kinanie is in the wider Athi River–Mavoko area, which has manufacturing and transport businesses. Ask about road width, truck access, power and water at the parcel."},
  {"id": "syokimau10", "area": "Syokimau", "title": "Katani Tarmac Road, Syokimau", "acres": 10, "price": 50, "priceBasis": "acre", "total": 500, "url": "syokimau-katani-road-10-acres.html", "description": "Ten acres fronting Katani Tarmac Road for a developer considering apartments, stand-alone homes, neighbourhood retail, or a mixed-use development.", "tags": ["Katani Road frontage", "Per-acre asking price"], "details": ["Ten acres fronting Katani Tarmac Road.", "Reported to be about five minutes from Syokimau Junction, with access to the Nairobi Expressway network. Travel times vary.", "KSh 50 million per acre, equivalent to KSh 500 million for all 10 acres."], "negotiable": false, "image": "assets/concept-mixed-use.webp", "imageAlt": "Apartments above shops facing a tree-lined street", "imageWidth": 619, "imageHeight": 417, "surroundings": "The parcel fronts Katani Tarmac Road. The supplied particulars describe a route to Syokimau Junction and the Nairobi Expressway network. Check the turning points, travel time and connection to services during a visit."}
];

const landCategories = {
  "kinanie85": [
    "industrial",
    "residential",
    "institutional",
    "commercial"
  ],
  "lukenya92": [
    "industrial",
    "residential",
    "institutional"
  ],
  "lukenya29": [
    "residential",
    "industrial"
  ],
  "lukenya50": [
    "commercial",
    "industrial"
  ],
  "lukenya100": [
    "commercial",
    "industrial"
  ],
  "lukenya150": [
    "commercial",
    "industrial"
  ],
  "acacia20": [
    "residential",
    "institutional"
  ],
  "karen1-9": [
    "residential",
    "commercial"
  ],
  "kinanie40": [
    "residential",
    "institutional"
  ],
  "kinanie21": [
    "institutional",
    "industrial"
  ],
  "lukenya200": [
    "industrial",
    "institutional",
    "residential",
    "commercial"
  ],
  "konza10": [
    "commercial",
    "industrial"
  ],
  "konza7-8": [
    "commercial",
    "industrial"
  ],
  "kimana60": [
    "agricultural"
  ],
  "ruai18": [
    "residential"
  ],
  "syokimau100": [
    "residential"
  ],
  "kinanie5": [
    "industrial",
    "commercial"
  ],
  "syokimau10": [
    "residential",
    "commercial"
  ],
  "kitanga1-75": [
    "residential"
  ],
  "kitanga1": [
    "residential"
  ],
  "kitanga2": [
    "residential"
  ],
  "kyasila4-7": [
    "residential",
    "agricultural"
  ]
};

function landSize(property) {
  return property.sizeLabel || property.acres + (property.acres === 1 ? ' acre' : ' acres');
}

function landPrice(property) {
  if (property.price == null) return 'Price on enquiry';
  const amount = property.price < 1
    ? Math.round(property.price * 1_000_000).toLocaleString('en-KE')
    : property.price + ' million';
  const basis = { acre: ' per acre', plot: ' per plot', total: ' total' };
  return 'KSh ' + amount + basis[property.priceBasis || 'acre'];
}

function pricePerAcre(property) {
  if (property.price == null || property.acres == null) return null;
  return property.priceBasis === 'total' ? property.price / property.acres : property.price;
}

function renderLandDetails(property) {
  const list = property.details.map(detail => '<li>' + detail + '</li>').join('');
  const enquiry = 'index.html?inquiry=property&amp;property=' + encodeURIComponent(property.id) + '#contact';
  return '<div class="detail-location">' + property.area + '</div><h2 id="panel-title">' + property.title
    + '</h2><div class="detail-summary"><div><span>Land size</span><strong>' + landSize(property)
    + '</strong></div><div><span>Asking price</span><strong>' + landPrice(property)
    + (property.negotiable ? ' (negotiable)' : '') + '</strong></div></div><ul class="detail-list">' + list
    + '</ul><p>Contact Danlo to confirm availability, pricing and suitability, or arrange a site visit.</p>'
    + '<div class="contact-list"><a href="' + enquiry + '">Enquire about this land</a>'
    + '<a href="tel:+254726892581">Call +254 726 892 581</a><a href="tel:+254707117466">Call +254 707 117 466</a></div>';
}

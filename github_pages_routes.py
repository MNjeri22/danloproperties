"""Build the directory URLs served by the static GitHub Pages site."""
from html import escape, unescape
import re
from urllib.parse import urlsplit, urlunsplit
from xml.etree import ElementTree as ET

PAGE_ROUTES = {
    "index.html": "/home/",
    "about.html": "/about-us/",
    "land.html": "/properties/",
    "articles.html": "/articles/",
    "international-investors.html": "/international-investors/",
    "institutional-investors.html": "/institutional-investors/",
}

HOME_SECTIONS = {
    "services": ("/services/", "services-title", "Our Services"),
    "contact": ("/contact/", "contact-title", "Contact"),
}

SOLD_PROPERTIES_REDIRECT = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Properties | Danlo Properties Ltd</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="{origin}/properties/">
<meta http-equiv="refresh" content="0;url=/properties/">
</head>
<body>
<p><a href="/properties/">Browse properties at Danlo Properties Ltd</a></p>
</body>
</html>
"""


def page_href(href, directory=None):
    url = urlsplit(unescape(href))
    if url.scheme or url.netloc:
        return href

    filename = url.path.lstrip("/")
    if not filename or filename == "index.html":
        if url.fragment in HOME_SECTIONS:
            return escape(urlunsplit(("", "", HOME_SECTIONS[url.fragment][0], url.query, "")), quote=True)
        if url.fragment in {"home", "about-danlo"}:
            path = "/home/" if url.fragment == "home" else "/about-us/"
            return escape(urlunsplit(("", "", path, url.query, "")), quote=True)
    if filename in PAGE_ROUTES:
        return escape(urlunsplit(("", "", PAGE_ROUTES[filename], url.query, url.fragment)), quote=True)
    if not filename and url.fragment and directory:
        return escape(urlunsplit(("", "", directory, url.query, url.fragment)), quote=True)
    return href


def rewrite_links(page, directory=None):
    def replace_link(match):
        skip_link, href = match.groups()
        if skip_link and href.startswith("#"):
            return f'{skip_link}href="{directory or ""}{href}"'
        return f'{skip_link or ""}href="{page_href(href, directory)}"'

    page = re.sub(r'(class="skip-link" )?\bhref="([^"]*)"', replace_link, page)
    page = re.sub(r'src="assets/(land-data|comparison|navigation)\.js(?:\?v=[1-3])?"', r'src="assets/\1.js?v=3"', page)
    page = re.sub(r'src="assets/inquiry\.js(?:\?v=\d+)?"', 'src="assets/inquiry.js?v=5"', page)
    if 'src="assets/navigation.js?v=3"' in page:
        page = page.replace('</head>', '<link rel="stylesheet" href="assets/chat.css?v=2">\n</head>', 1)
        page = page.replace('</body>', '<script type="module" src="assets/chat.js?v=2"></script>\n</body>', 1)
    return page


def page_url(page, url):
    page = re.sub(r'<link rel="canonical" href="[^"]+">', f'<link rel="canonical" href="{url}">', page)
    return re.sub(r'<meta property="og:url" content="[^"]+">', f'<meta property="og:url" content="{url}">', page)


def section_page(home, section_id, title_id, title):
    section = re.search(fr'<section [^>]*\bid="{section_id}"[^>]*>.*?</section>', home, re.S).group()
    section = re.sub(fr'<h2 id="{title_id}">(.*?)</h2>', fr'<h1 id="{title_id}">\1</h1>', section, count=1, flags=re.S)
    main = f'<main id="section-main" tabindex="-1" aria-labelledby="{title_id}">\n{section}\n</main>'
    page = re.sub(r'<main\b.*?</main>', lambda _: main, home, count=1, flags=re.S)
    page = page.replace('<a class="skip-link" href="#home">', '<a class="skip-link" href="#section-main">', 1)
    page = page.replace(".services-heading h2", ".services-heading h1").replace(".contact-copy h2", ".contact-copy h1")
    page = page.replace('<a href="#home" aria-current="page">', '<a href="#home">', 1)
    page = re.sub(fr'<a href="#{section_id}">(?=(?:Services|Contact)</a>)', fr'<a href="#{section_id}" aria-current="page">', page, count=1)
    page = re.sub(r'<title>[^<]+</title>', f'<title>{title} | Danlo Properties Ltd</title>', page, count=1)
    page = re.sub(r'<meta property="og:title" content="[^"]+">', f'<meta property="og:title" content="{title} | Danlo Properties Ltd">', page, count=1)
    description = {
        "services": "Explore Danlo’s land services, from finding a parcel to arranging a visit.",
        "contact": "Contact Danlo Properties Ltd with a land enquiry, investment question, or preferred site visit date.",
    }[section_id]
    return re.sub(r'<meta (name="description"|property="og:description") content="[^"]+">', fr'<meta \1 content="{description}">', page)


def publish_routes(target, origin):
    # Keep the existing top-level documents available to saved and shared links.
    pages = {path.name: path.read_text() for path in target.glob("*.html")}
    for name, page in pages.items():
        if name in PAGE_ROUTES:
            page = page_url(page, origin + PAGE_ROUTES[name])
        (target / name).write_text(rewrite_links(page))

    directory_pages = {route: pages[name] for name, route in PAGE_ROUTES.items()}
    directory_pages.update({
        route: section_page(pages["index.html"], section_id, title_id, title)
        for section_id, (route, title_id, title) in HOME_SECTIONS.items()
    })
    for route, page in directory_pages.items():
        path = target / route.strip("/") / "index.html"
        path.parent.mkdir(parents=True, exist_ok=True)
        page = page_url(page, origin + route)
        # Shared assets and relative URLs generated by the existing scripts resolve from the site root.
        page = page.replace("<head>", '<head>\n<base href="/">', 1)
        path.write_text(rewrite_links(page, directory=route))

    retired_route = target / "sold-properties"
    retired_route.mkdir(exist_ok=True)
    (retired_route / "index.html").write_text(SOLD_PROPERTIES_REDIRECT.format(origin=origin))

    scripts = {
        "inquiry.js": [
            ("'index.html?' + query + '#contact'", "'/contact/?' + query"),
            ("new URL(property.url, location.href)", "new URL(property.url, document.baseURI)"),
        ],
        "land-data.js": [
            ("'index.html?inquiry=property&amp;property=' + encodeURIComponent(property.id) + '#contact'", "'/contact/?inquiry=property&amp;property=' + encodeURIComponent(property.id)"),
        ],
        "comparison.js": [
            ("'index.html?inquiry=visit&property='+encodeURIComponent(p.id)+'#contact'", "'/contact/?inquiry=visit&property='+encodeURIComponent(p.id)"),
        ],
        "navigation.js": [
            ("getElementById('contact')", "getElementById('featured-land')"),
            ("current='#home'", "current='/home/'"),
            ("'featured-land','land.html'", "'featured-land','/properties/'"),
            ("'about-danlo','about.html'", "'about-danlo','/about-us/'"),
            ("'ceo-founder','about.html'", "'ceo-founder','/about-us/'"),
            ("'services','#services'", "'services','/services/'"),
            ("'contact','#contact'", "'contact','/contact/'"),
        ],
    }
    for name, replacements in scripts.items():
        path = target / "assets" / name
        source = path.read_text()
        for old, new in replacements:
            source = source.replace(old, new)
        path.write_text(source)

    sitemap = target / "sitemap.xml"
    namespace = "http://www.sitemaps.org/schemas/sitemap/0.9"
    ET.register_namespace("", namespace)
    entries = ET.parse(sitemap)
    for entry in entries.findall(f".//{{{namespace}}}loc"):
        if entry.text == origin + "/":
            entry.text = origin + "/home/"
        elif entry.text.startswith(origin + "/"):
            entry.text = origin + page_href(entry.text[len(origin):])
    for route, _, _ in HOME_SECTIONS.values():
        if not any(entry.text == origin + route for entry in entries.findall(f".//{{{namespace}}}loc")):
            entry = ET.SubElement(entries.getroot(), f"{{{namespace}}}url")
            ET.SubElement(entry, f"{{{namespace}}}loc").text = origin + route
    ET.indent(entries, space="  ")
    entries.write(sitemap, encoding="utf-8", xml_declaration=True)
    return len(directory_pages)

// Renders the marketing (home) or support page for the app named by `?app=<id>`,
// using the content in apps/<id>.json. Without `?app=` it shows SketchGuide,
// so the URLs already submitted to the App Store keep working.
const DEFAULT_APP = "sketchguide";

const params = new URLSearchParams(location.search);
const requested = params.get("app") || DEFAULT_APP;
const appId = /^[a-z0-9-]+$/.test(requested) ? requested : "";
const page = document.body.dataset.page;
const main = document.querySelector("main");

function el(tag, text, attrs = {}) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

// Links between this site's pages keep the app selection.
function pageUrl(path) {
  return appId === DEFAULT_APP ? path : `${path}?app=${appId}`;
}

function renderHome(app) {
  document.title = app.name;
  main.append(el("h1", app.name));
  if (app.tagline) main.append(el("p", app.tagline, { class: "tagline" }));
  main.append(el("p", app.description));
  if (app.features?.length) {
    const list = el("ul", "", { class: "features" });
    for (const feature of app.features) list.append(el("li", feature));
    main.append(list);
  }
  const links = el("div", "", { class: "links" });
  if (app.appStoreUrl) links.append(el("a", "Download on the App Store", { href: app.appStoreUrl }));
  if (app.privacyUrl) links.append(el("a", "Privacy Policy", { href: app.privacyUrl }));
  links.append(el("a", "Support", { href: pageUrl("./support.html") }));
  main.append(links);
}

function renderSupport(app) {
  const support = app.support;
  document.title = `Support - ${app.name}`;
  main.append(el("h1", `${app.name} Support`));
  main.append(el("p", support.intro, { class: "intro" }));
  for (const topic of support.topics) {
    main.append(el("h2", topic.title), el("p", topic.body));
  }

  const contact = el("p", `${support.contact.text} `);
  contact.append(el("a", support.contact.linkLabel, { href: support.contact.url }), ".");
  main.append(el("h2", "Contact"), contact);

  if (app.privacyUrl) {
    const privacy = el("p", "Read the ");
    privacy.append(el("a", `${app.name} Privacy Policy`, { href: app.privacyUrl }), ".");
    main.append(el("h2", "Privacy"), privacy);
  }
}

function renderNotFound() {
  document.title = "Page not found";
  main.append(el("h1", "Page not found"));
  main.append(el("p", "We couldn't find this app. Please check the link and try again."));
}

try {
  const response = await fetch(`./apps/${appId}.json`);
  if (!appId || !response.ok) throw new Error(`Unknown app: ${requested}`);
  const app = await response.json();
  if (app.theme?.accent) document.documentElement.style.setProperty("--accent", app.theme.accent);
  if (app.theme?.homeBackground) document.documentElement.style.setProperty("--home-background", app.theme.homeBackground);
  (page === "support" ? renderSupport : renderHome)(app);
} catch (error) {
  console.error(error);
  renderNotFound();
}

const STORAGE_KEY = "netflix-clone-my-list";

const allTitles = rows.flatMap((row) => row.titles);
const findTitle = (id) => allTitles.find((title) => title.id === id);
const byId = (id) => document.getElementById(id);

const browse = byId("browse");
const search = byId("search");
const results = byId("results");
const details = byId("details");
const saveButton = byId("details-save");

/* My List, kept in this browser */

function loadMyList() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter(findTitle) : [];
  } catch {
    return [];
  }
}

function storeMyList() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(myList));
  } catch {
    // Storage can be turned off: the list then lasts until the page is closed
  }
}

let myList = loadMyList();

/* Cards and rows */

function createCard(title) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  const picture = document.createElement("img");

  button.type = "button";
  button.className = "card";
  button.dataset.id = title.id;
  picture.src = `assets/posters/${title.id}.jpg`;
  picture.alt = `${title.title} (${title.year})`;
  picture.loading = "lazy";
  picture.width = 560;
  picture.height = 336;

  button.append(picture);
  item.append(button);
  return item;
}

function createScrollButton(list, name, direction) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "scroll-button";
  button.textContent = direction < 0 ? "❮" : "❯";
  button.setAttribute(
    "aria-label",
    `Scroll ${name} ${direction < 0 ? "back" : "forward"}`
  );
  button.addEventListener("click", () => {
    list.scrollBy({ left: direction * list.clientWidth * 0.8 });
  });
  return button;
}

function createRow(name, titles) {
  const section = document.createElement("section");
  const heading = document.createElement("h2");
  const list = document.createElement("ul");

  section.className = "row";
  heading.textContent = name;
  list.className = "row-list";
  list.append(...titles.map(createCard));

  section.append(
    heading,
    createScrollButton(list, name, -1),
    createScrollButton(list, name, 1),
    list
  );
  return section;
}

const myListRow = createRow("My List", []);
myListRow.id = "my-list";

function showMyList() {
  const list = myListRow.querySelector("ul");
  if (myList.length > 0) {
    list.replaceChildren(...myList.map((id) => createCard(findTitle(id))));
    return;
  }
  const empty = document.createElement("li");
  empty.className = "empty";
  empty.textContent = "Open a title and choose “Add to My List” to keep it here.";
  list.replaceChildren(empty);
}

showMyList();
byId("rows").append(
  myListRow,
  ...rows.map((row) => createRow(row.name, row.titles))
);

/* Search */

// "Spider-Man" and "spiderman" should match, and so should "Protégé" and "protege"
const simplify = (text) =>
  text
    .normalize("NFD")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

function matches(title, words) {
  const fields = [title.title, title.genre, title.type, title.year].map(simplify);
  return words.every((word) => fields.some((field) => field.includes(word)));
}

function showResults() {
  const query = search.value.trim();
  const words = query.split(/\s+/).map(simplify).filter(Boolean);

  browse.hidden = query !== "";
  results.hidden = query === "";
  if (query === "") return;

  const found =
    words.length > 0 ? allTitles.filter((title) => matches(title, words)) : [];
  byId("results-title").textContent =
    found.length === 0
      ? `No titles found for “${query}”`
      : `${found.length} ${found.length === 1 ? "title" : "titles"} for “${query}”`;
  byId("results-list").replaceChildren(...found.map(createCard));
}

search.addEventListener("input", () => {
  showResults();
  window.scrollTo({ top: 0 });
});

// My List is hidden during a search, so leave the search first
document.querySelector(".my-list-link").addEventListener("click", () => {
  search.value = "";
  showResults();
});

// Browsers can keep the search text when you come back to the page
window.addEventListener("pageshow", showResults);

/* Details */

let openTitle = null;

function showSaveButton() {
  saveButton.textContent = myList.includes(openTitle.id)
    ? "✓ Remove from My List"
    : "+ Add to My List";
}

function showDetails(title) {
  openTitle = title;
  byId("details-picture").src = `assets/posters/${title.id}.jpg`;
  byId("details-title").textContent = title.title;
  byId("details-facts").textContent = `${title.year} · ${title.type} · ${title.genre}`;
  byId("details-about").textContent = title.about;

  const trailer = byId("details-trailer");
  if (title.id === "avengers-endgame-2019") {
    trailer.textContent = "▶ Play trailer";
    trailer.href = "trailer.html";
  } else {
    const query = encodeURIComponent(`${title.title} ${title.year} trailer`);
    trailer.textContent = "Find trailer on YouTube";
    trailer.href = `https://www.youtube.com/results?search_query=${query}`;
  }

  showSaveButton();
  details.showModal();
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (button) showDetails(findTitle(button.dataset.id));
});

saveButton.addEventListener("click", () => {
  const { id } = openTitle;
  myList = myList.includes(id)
    ? myList.filter((saved) => saved !== id)
    : [id, ...myList];
  storeMyList();
  showMyList();
  showSaveButton();
});

byId("details-close").addEventListener("click", () => details.close());

// A click on the dialog itself, not its contents, is a click outside the box
details.addEventListener("click", (event) => {
  if (event.target === details) details.close();
});

// The card that opened the box may be gone if My List changed
details.addEventListener("close", () => {
  const focused = document.activeElement;
  if (focused !== document.body && !details.contains(focused)) return;
  const section = browse.hidden ? results : browse;
  const card = section.querySelector(`.card[data-id="${openTitle.id}"]`);
  (card ?? search).focus({ preventScroll: true });
});

// Hits Deep 2027 rooms. Times are local show time.

const STOPS = [
  { date: "2027-01-28", city: "Fayetteville, NC", venue: "Crown Coliseum", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-01-29", city: "Lexington, KY", venue: "Rupp Arena", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-01-30", city: "Huntsville, AL", venue: "Propst Arena", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-01-31", city: "Lafayette, LA", venue: "Cajundome", show: "6:30 pm", doors: "5:00 pm" },
  { date: "2027-02-04", city: "Tampa, FL", venue: "Benchmark International Arena", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-02-05", city: "Sunrise, FL", venue: "Amerant Bank Arena", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-02-06", city: "Orlando, FL", venue: "Kia Center", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-02-07", city: "Estero, FL", venue: "Hertz Arena", show: "6:30 pm", doors: "5:00 pm" },
  { date: "2027-02-11", city: "Pensacola, FL", venue: "Pensacola Bay Center", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-02-12", city: "Sugar Land, TX", venue: "Smart Financial Centre", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-02-13", city: "Grand Prairie, TX", venue: "Texas Trust CU Theatre", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-02-18", city: "Columbus, OH", venue: "Nationwide Arena", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-02-19", city: "Fairfax, VA", venue: "EagleBank Arena", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-02-20", city: "Fairfax, VA", venue: "EagleBank Arena", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-02-21", city: "Norfolk, VA", venue: "Chartway Arena", show: "6:30 pm", doors: "5:00 pm" },
  { date: "2027-02-25", city: "Jacksonville, FL", venue: "VyStar Veterans Memorial Arena", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-02-26", city: "Nashville, TN", venue: "Bridgestone Arena", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-02-27", city: "Duluth, GA", venue: "Gas South Arena", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-02-28", city: "Knoxville, TN", venue: "Thompson-Boling Arena at Food City Center", show: "6:30 pm", doors: "5:00 pm" },
  { date: "2027-03-04", city: "Toledo, OH", venue: "Huntington Center", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-03-05", city: "Fishers, IN", venue: "Fishers Event Center", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-03-06", city: "Cape Girardeau, MO", venue: "Show Me Center", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-03-07", city: "Grand Rapids, MI", venue: "Van Andel Arena", show: "6:30 pm", doors: "5:00 pm" },
  { date: "2027-03-11", city: "Austin, TX", venue: "Moody Center", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-03-12", city: "San Antonio, TX", venue: "Freeman Coliseum", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-03-13", city: "Lubbock, TX", venue: "United Supermarkets Arena", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-03-16", city: "Sioux Falls, SD", venue: "Denny Sanford Premier Center", show: "7:00 pm", doors: "5:30 pm", note: "Moved from 2026. Tickets from the old date still work." },
  { date: "2027-03-17", city: "Fargo, ND", venue: "Fargodome", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-03-19", city: "Rockford, IL", venue: "BMO Center", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-03-20", city: "St. Louis, MO", venue: "Chaifetz Arena", show: "7:00 pm", doors: "5:30 pm" },
  { date: "2027-03-21", city: "Tulsa, OK", venue: "BOK Center", show: "6:30 pm", doors: "5:00 pm" },
];

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

let showPlayed = false;
let query = "";

const app = document.getElementById("app");
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menu-toggle");

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
  });
}

function parseDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function todayStart() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function sameDay(iso, day) {
  return parseDate(iso).getTime() === day.getTime();
}

function daysFromToday(iso, today) {
  return Math.round((parseDate(iso) - today) / 86400000);
}

function longDate(iso) {
  const date = parseDate(iso);
  return `${WEEKDAYS[date.getDay()]}, ${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

function shortDate(iso) {
  const date = parseDate(iso);
  return `${MONTHS_SHORT[date.getMonth()]} ${date.getDate()}`;
}

function mapHref(stop) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${stop.venue}, ${stop.city}`)}`;
}

function boardState() {
  const today = todayStart();
  const stops = [...STOPS].sort((a, b) => a.date.localeCompare(b.date));
  const current = stops.find((stop) => sameDay(stop.date, today)) || null;
  const upcoming = stops.filter((stop) => parseDate(stop.date) >= today);
  const next = upcoming.find((stop) => stop !== current) || null;
  const featured = current || next || stops[stops.length - 1] || null;
  const later = featured ? stops.filter((stop) => stop.date > featured.date).slice(0, 4) : [];
  const played = stops.filter((stop) => parseDate(stop.date) < today);
  return { today, stops, current, next, featured, later, played };
}

function answerLabel(state) {
  if (state.current) return "Tonight";
  if (!state.next) return "Last room";
  const days = daysFromToday(state.next.date, state.today);
  if (days === 1) return "Tomorrow";
  return "Next room";
}

function countBlock(state) {
  if (!state.featured) return "";
  if (state.current) {
    return `<div class="count"><strong>Now</strong><span>doors ${esc(state.current.doors)}</span></div>`;
  }
  if (!state.next) {
    return `<div class="count"><strong>Over</strong><span>last show</span></div>`;
  }
  const days = daysFromToday(state.next.date, state.today);
  const unit = days === 1 ? "day" : "days";
  return `<div class="count"><strong>${days}</strong><span>${unit} out</span></div>`;
}

function renderNow(state) {
  const featured = state.featured;
  const upcoming = state.stops.filter((stop) => parseDate(stop.date) >= state.today);
  const lede = state.current
    ? "He's in the building. Don't text — the answer is right here."
    : state.next
      ? "For family: look here before you text. No show tonight; next room is below."
      : "The run is over. This page kept the rooms so you wouldn't have to ask.";

  const groups = new Map();
  upcoming.forEach((stop) => {
    const key = MONTHS[parseDate(stop.date).getMonth()];
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(stop);
  });

  const dates = [...groups.entries()]
    .map(
      ([month, stops]) => `
        <section class="month">
          <h2>${esc(month)}</h2>
          ${stops.map((stop) => stopMarkup(stop, state.today)).join("")}
        </section>
      `
    )
    .join("");

  return `
    <section class="wrap hero">
      <p class="kicker">Hits Deep 2027</p>
      <h1>Where is Will?</h1>
      <p class="lede">${esc(lede)}</p>
      ${
        featured
          ? `
            <article class="answer">
              <div>
                <p class="answer-label">${esc(answerLabel(state))}</p>
                <h2>${esc(featured.venue)}</h2>
                <p class="answer-city">${esc(featured.city)}</p>
                <p class="answer-time">${esc(longDate(featured.date))} · Show ${esc(featured.show)} · Doors ${esc(featured.doors)}</p>
                <a class="answer-link" href="${mapHref(featured)}" target="_blank" rel="noopener noreferrer">Open the map</a>
              </div>
              ${countBlock(state)}
            </article>
          `
          : ""
      }
      <div class="home-dates">
        <h2 class="section-title">The run</h2>
        <p class="home-dates-lede">${upcoming.length} shows left · bookmark this, then leave him alone</p>
        ${dates || `<p class="empty">Nothing left on the route.</p>`}
      </div>
    </section>
  `;
}

function stopMarkup(stop, today) {
  const date = parseDate(stop.date);
  const tonight = sameDay(stop.date, today);
  const played = date < today;
  const classes = ["stop", tonight ? "tonight" : "", played ? "played" : ""].filter(Boolean).join(" ");
  const note = stop.note ? `<p class="note">${esc(stop.note)}</p>` : "";
  return `
    <a class="${classes}" href="${mapHref(stop)}" target="_blank" rel="noopener noreferrer">
      <span class="daybox">
        <span class="weekday">${esc(WEEKDAYS_SHORT[date.getDay()])}</span>
        <span class="daynum">${date.getDate()}</span>
      </span>
      <span>
        <p class="venue-name">${esc(stop.venue)}</p>
        <p class="venue-meta">${esc(stop.city)} · ${esc(stop.show)} · doors ${esc(stop.doors)}</p>
        ${note}
      </span>
      <span class="map-cue">Map</span>
    </a>
  `;
}

function renderRoute(state) {
  const visible = showPlayed ? state.stops : state.stops.filter((stop) => parseDate(stop.date) >= state.today);
  const groups = new Map();
  visible.forEach((stop) => {
    const key = MONTHS[parseDate(stop.date).getMonth()];
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(stop);
  });

  const months = [...groups.entries()]
    .map(
      ([month, stops]) => `
        <section class="month">
          <h2>${esc(month)}</h2>
          ${stops.map((stop) => stopMarkup(stop, state.today)).join("")}
        </section>
      `
    )
    .join("");

  const playedToggle = state.played.length
    ? `<button class="ghost" type="button" data-played>${showPlayed ? "Hide played shows" : `Show ${state.played.length} played`}</button>`
    : "";

  return `
    <section class="wrap page-head">
      <p class="kicker">For family</p>
      <h1>The route</h1>
      <p class="lede">${state.stops.length} shows, January through March. Same answer every time someone asks.</p>
      <div class="tools">${playedToggle}</div>
      ${months || `<p class="empty">Nothing left on the route.</p>`}
    </section>
  `;
}

function renderVenues(state) {
  const needle = query.trim().toLowerCase();
  const rooms = state.stops.filter((stop) => {
    if (!needle) return true;
    return `${stop.venue} ${stop.city}`.toLowerCase().includes(needle);
  });

  const cards = rooms.length
    ? `<div class="rooms">
        ${rooms
          .map(
            (stop) => `
              <a class="room" href="${mapHref(stop)}" target="_blank" rel="noopener noreferrer">
                <span class="room-date">${esc(shortDate(stop.date))}</span>
                <strong>${esc(stop.venue)}</strong>
                <span>${esc(stop.city)}</span>
              </a>
            `
          )
          .join("")}
      </div>`
    : `<p class="empty">No room matches that.</p>`;

  return `
    <section class="wrap page-head">
      <p class="kicker">The buildings</p>
      <h1>Venues</h1>
      <p class="lede">Search a city when someone asks which arena he's in.</p>
      <div class="tools">
        <input class="find" data-find type="search" value="${esc(query)}" placeholder="Find a room or a city" aria-label="Find a venue" />
      </div>
      ${cards}
    </section>
  `;
}

function byDate(stops) {
  const map = new Map();
  stops.forEach((stop) => {
    if (!map.has(stop.date)) map.set(stop.date, []);
    map.get(stop.date).push(stop);
  });
  return map;
}

function monthGrid(year, monthIndex, stopsByDate, today) {
  const first = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const startPad = first.getDay();
  const cells = [];

  for (let i = 0; i < startPad; i += 1) {
    cells.push(`<div class="cal-cell is-empty" aria-hidden="true"></div>`);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const iso = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const shows = stopsByDate.get(iso) || [];
    const isToday = sameDay(iso, today);
    const classes = ["cal-cell", shows.length ? "has-show" : "", isToday ? "is-today" : ""]
      .filter(Boolean)
      .join(" ");

    const body = shows.length
      ? shows
          .map(
            (stop) => `
              <a class="cal-show" href="${mapHref(stop)}" target="_blank" rel="noopener noreferrer">
                <span class="cal-venue">${esc(stop.venue)}</span>
                <span class="cal-city">${esc(stop.city)}</span>
                <span class="cal-time">${esc(stop.show)}</span>
              </a>
            `
          )
          .join("")
      : "";

    cells.push(`
      <div class="${classes}">
        <span class="cal-day">${day}</span>
        ${body}
      </div>
    `);
  }

  while (cells.length % 7 !== 0) {
    cells.push(`<div class="cal-cell is-empty" aria-hidden="true"></div>`);
  }

  return `
    <section class="cal-month">
      <h2>${esc(MONTHS[monthIndex])} ${year}</h2>
      <div class="cal-weekdays" aria-hidden="true">
        ${WEEKDAYS_SHORT.map((day) => `<span>${esc(day)}</span>`).join("")}
      </div>
      <div class="cal-grid">${cells.join("")}</div>
    </section>
  `;
}

function renderCalendar(state) {
  const stopsByDate = byDate(state.stops);
  const months = [
    monthGrid(2027, 0, stopsByDate, state.today),
    monthGrid(2027, 1, stopsByDate, state.today),
    monthGrid(2027, 2, stopsByDate, state.today),
  ].join("");

  return `
    <section class="wrap page-head calendar-view">
      <div class="print-banner">
        <div>
          <p class="print-title">Where is Will</p>
          <p class="print-sub">Hits Deep 2027 · for family</p>
        </div>
        <p class="print-count">${state.stops.length} shows</p>
      </div>
      <div class="screen-only">
        <p class="kicker">Fridge-ready</p>
        <h1>Calendar</h1>
        <p class="lede">Print it. Stick it on the fridge.</p>
        <div class="tools">
          <button class="print-btn" type="button" data-print>Print calendar</button>
        </div>
      </div>
      <div class="calendar-stack">${months}</div>
      <p class="print-foot">For family. Check here before you text. Doors and show times are local.</p>
    </section>
  `;
}

const views = {
  now: renderNow,
  route: renderRoute,
  venues: renderVenues,
  calendar: renderCalendar,
};

function currentView() {
  const raw = (location.hash || "#now").slice(1).replace(/^\/+/, "");
  const name = raw || "now";
  return views[name] ? name : "now";
}

if (!location.hash || location.hash === "#/" || location.hash === "#") {
  history.replaceState(null, "", "#now");
}

function closeMenu() {
  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function render({ scroll = true, restore = false } = {}) {
  const name = currentView();
  const state = boardState();
  app.innerHTML = views[name](state);

  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === name) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  if (name === "now" && state.featured) {
    document.title = `${state.featured.venue} — Where is Will`;
  } else if (name === "now") {
    document.title = "Where is Will";
  } else {
    document.title = `${name[0].toUpperCase()}${name.slice(1)} — Where is Will`;
  }

  if (scroll) window.scrollTo(0, 0);

  if (restore) {
    const input = app.querySelector("[data-find]");
    if (input) {
      input.focus();
      const end = input.value.length;
      input.setSelectionRange(end, end);
    }
  }
}

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

app.addEventListener("click", (event) => {
  if (event.target.closest("[data-print]")) {
    window.print();
    return;
  }
  if (!event.target.closest("[data-played]")) return;
  showPlayed = !showPlayed;
  render({ scroll: false });
});

app.addEventListener("input", (event) => {
  if (!event.target.matches("[data-find]")) return;
  query = event.target.value;
  render({ scroll: false, restore: true });
});

window.addEventListener("hashchange", () => {
  closeMenu();
  render();
});

render();

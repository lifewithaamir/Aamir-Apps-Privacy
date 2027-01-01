(() => {
  const apps = [
    {
        name: "Tile Sort 3D",
        slug: "tile-sort-3d",
        description: "An offline-first Android tile-sorting puzzle with locally saved progress and Google Mobile Ads test ads.",
        publishedAt: "2027-01-01",
        icon: "./assets/tile-sort-3d-icon.png",
        policy: "./apps/tile-sort-3d/",
      },
        {
      name: "MagicSlate",
      slug: "magic-slate",
      description: "An offline-first Android drawing and coloring app with drawings, local rewards, and saved progress.",
      publishedAt: "2027-01-01",
      icon: "./assets/magic-slate-icon.webp",
      policy: "./apps/magic-slate/",
    },
    {
      name: "Sheru Hustle",
      slug: "sheru-hustle",
      description: "An offline-first 3D Android runner with locally saved progress and optional Google test ads.",
      publishedAt: "2026-12-22",
      icon: "./assets/sheru-hustle-icon.png",
      policy: "./apps/sheru-hustle/",
    },
    {
      name: "OpticTouch Screen Lock",
      slug: "optictouch-screen-lock",
      description: "A Touch + Swipe Android lock companion with optional intruder protection and on-device selfie capture.",
      publishedAt: "2026-12-18",
      icon: "./assets/optictouch-screen-lock-icon.png",
      policy: "./apps/optictouch-screen-lock/",
    },
    {
      name: "Recall Pulse",
      slug: "recall-pulse",
      description: "An offline-first memory game with 20 stages, locally saved progress, themes, and Google ads.",
      publishedAt: "2026-12-14",
      icon: "./assets/recall-pulse-icon.png",
      policy: "./apps/recall-pulse/",
    },
    {
      name: "NextGen Ludo",
      slug: "nextgenludo",
      description: "A portrait-first multiplayer Ludo game with online matches, local offline play, friends, virtual coins, and optional match voice.",
      publishedAt: "2026-12-22",
      icon: "./assets/nextgenludo-logo.jpg?v=20261229-1",
      iconAlt: "Official NextGen Ludo logo with glowing blue NextGen lettering, a game board, and gold Ludo lettering",
      policy: "./apps/nextgenludo/",
    },
    {
      name: "Word Magic",
      slug: "word-magic",
      description: "An offline-first Android word game with a locally saved profile, progress, coins, and optional ads.",
      publishedAt: "2026-12-09",
      icon: "./assets/word-magic-icon.png",
      policy: "./apps/word-magic/",
    },
    {
      name: "Tic-Tac-Toe",
      slug: "tictactoe",
      description: "An offline-friendly Android game with player profiles, stage progression, and local scores.",
      publishedAt: "2026-11-28",
      icon: "./assets/tictactoe-icon.svg",
      policy: "./apps/tictactoe/",
    },
    {
      name: "WhatsWeb Pro",
      slug: "whatsweb-pro",
      description: "An independent WhatsApp Web companion with optional on-device notification history and utility controls.",
      publishedAt: "2026-11-27",
      icon: "./assets/whatsweb-pro-icon.png",
      policy: "./apps/whatsweb-pro/",
    },
  ];
  const pageSize = 6;
  const list = document.querySelector("#app-list");
  const pagination = document.querySelector("#pagination");
  const emptyState = document.querySelector("#empty-state");
  const year = document.querySelector("#year");

  if (year) year.textContent = String(new Date().getFullYear());
  if (!list || !pagination || !emptyState) return;

  const sorted = [...apps].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const requestedPage = Number.parseInt(new URLSearchParams(location.search).get("page") || "1", 10);
  const page = Number.isFinite(requestedPage) ? Math.min(totalPages, Math.max(1, requestedPage)) : 1;
  const visibleApps = sorted.slice((page - 1) * pageSize, page * pageSize);

  if (visibleApps.length === 0) {
    emptyState.hidden = false;
    return;
  }

  const dateFormatter = new Intl.DateTimeFormat(undefined, { year: "numeric", month: "short", day: "numeric" });
  for (const app of visibleApps) {
    const card = document.createElement("a");
    card.className = "app-card";
    card.href = app.policy;
    card.setAttribute("aria-label", `Read the ${app.name} privacy policy`);

    const top = document.createElement("div");
    top.className = "app-card-top";

    const icon = document.createElement("img");
    icon.className = "app-card-icon";
    icon.src = app.icon;
    icon.alt = app.iconAlt || `${app.name} app icon`;
    icon.width = 64;
    icon.height = 64;
    icon.loading = "lazy";

    const titleBlock = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = app.name;
    const date = document.createElement("p");
    date.className = "app-card-date";
    date.textContent = `Policy updated ${dateFormatter.format(new Date(`${app.publishedAt}T00:00:00`))}`;
    titleBlock.append(title, date);
    top.append(icon, titleBlock);

    const description = document.createElement("p");
    description.className = "app-card-description";
    description.textContent = app.description;

    const action = document.createElement("span");
    action.className = "app-card-action";
    action.textContent = "View privacy policy →";
    card.append(top, description, action);
    list.append(card);
  }

  if (totalPages > 1) {
    pagination.hidden = false;
    const addPageLink = (label, targetPage, current = false, disabled = false) => {
      if (disabled) {
        const span = document.createElement("span");
        span.className = "page-link";
        span.setAttribute("aria-disabled", "true");
        span.textContent = label;
        pagination.append(span);
        return;
      }
      const link = document.createElement("a");
      link.className = "page-link";
      link.href = targetPage === 1 ? "./" : `?page=${targetPage}`;
      link.textContent = label;
      if (current) {
        link.setAttribute("aria-current", "page");
        link.setAttribute("aria-label", `Page ${targetPage}, current page`);
      } else {
        link.setAttribute("aria-label", `Go to page ${targetPage}`);
      }
      pagination.append(link);
    };

    addPageLink("Previous", page - 1, false, page === 1);
    for (let number = 1; number <= totalPages; number += 1) {
      addPageLink(String(number), number, number === page);
    }
    addPageLink("Next", page + 1, false, page === totalPages);
  }
})();

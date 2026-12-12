const listEl = document.getElementById("plugin-list");
const viewEl = document.getElementById("plugin-view");

async function loadServer(manifestUrl = "./server/plugins.json") {
  const res = await fetch(manifestUrl);
  const data = await res.json();

  listEl.innerHTML = "";
  for (const item of data.plugins) {
    const btn = document.createElement("button");
    btn.textContent = `${item.name} (v${item.version})`;
    btn.onclick = async () => {
      const mod = await import(item.entry);
      mod.default.render(viewEl);
    };
    listEl.appendChild(btn);
  }
}

loadServer();

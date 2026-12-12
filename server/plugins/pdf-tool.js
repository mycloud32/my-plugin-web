export default {
  id: "pdf-tool",
  title: "PDF Helper",
  render(container) {
    container.innerHTML = `
      <h3>PDF Helper চালু হয়েছে</h3>
      <button id="run-plugin">কাজ শুরু করুন</button>
      <p id="plugin-status"></p>
    `;

    container.querySelector("#run-plugin").onclick = () => {
      container.querySelector("#plugin-status").textContent = "প্লাগইন সফলভাবে কাজ করেছে।";
    };
  }
};

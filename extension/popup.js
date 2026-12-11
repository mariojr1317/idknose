const APP_URL = "https://mariojr1317.github.io/idknose/";
document.getElementById("openApp").addEventListener("click", () => {
  chrome.tabs.create({ url: APP_URL });
  window.close();
});

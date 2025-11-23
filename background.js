// This script runs in the background of the extension.
// It listens for when the user clicks the extension's icon.
chrome.action.onClicked.addListener((tab) => {
  // When the icon is clicked, create a new tab with the app's index.html page.
  chrome.tabs.create({
    url: chrome.runtime.getURL("index.html")
  });
});

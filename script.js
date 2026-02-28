const tabs = Array.from(document.querySelectorAll(".tab"));
const panels = Array.from(document.querySelectorAll(".panel"));

function activateTab(tabName) {
  tabs.forEach((tabButton) => {
    const isMatch = tabButton.dataset.tab === tabName;
    tabButton.classList.toggle("is-active", isMatch);
    tabButton.setAttribute("aria-selected", String(isMatch));
  });

  panels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === tabName);
  });
}

tabs.forEach((tabButton) => {
  tabButton.addEventListener("click", () => {
    activateTab(tabButton.dataset.tab);
  });
});

activateTab("pod");

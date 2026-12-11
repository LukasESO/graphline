const dialog = document.querySelector("#application-dialog");
const openButtons = [
  document.querySelector("#open-application"),
  document.querySelector("#open-application-secondary"),
];

openButtons.forEach((button) => {
  button?.addEventListener("click", () => dialog.showModal());
});

document.querySelector("#close-dialog")?.addEventListener("click", () => {
  dialog.close();
});

dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

document.querySelector("#application-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());

  localStorage.setItem("graphline-application-draft", JSON.stringify(data));

  const status = document.querySelector("#draft-status");
  status.textContent = "Draft saved locally in this browser.";
});

const savedDraft = localStorage.getItem("graphline-application-draft");
if (savedDraft) {
  try {
    const data = JSON.parse(savedDraft);
    const form = document.querySelector("#application-form");
    if (form && data.profile) form.elements.profile.value = data.profile;
    if (form && data.story) form.elements.story.value = data.story;
    if (form && data.category) {
      const category = form.querySelector(
        `input[name="category"][value="${CSS.escape(data.category)}"]`
      );
      if (category) category.checked = true;
    }
  } catch {
    localStorage.removeItem("graphline-application-draft");
  }
}

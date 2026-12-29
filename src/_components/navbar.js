const page = document.documentElement
const themeButton = document.querySelector(".theme-button")
const themeColor = document.querySelector('meta[name="theme-color"]')

function updateTheme() {
  const light = page.dataset.theme === "light"
  themeButton.querySelector("span").textContent = light ? "Dark mode" : "Light mode"
  themeColor.content = getComputedStyle(page).getPropertyValue("--surface").trim()
}

updateTheme()
themeButton.hidden = false
themeButton.addEventListener("click", () => {
  page.dataset.theme = page.dataset.theme === "light" ? "dark" : "light"
  updateTheme()
  try {
    localStorage.setItem("theme", page.dataset.theme)
  } catch {
    // The toggle also works when storage is disabled.
  }
})

const dialog = document.querySelector("#share")
const heading = dialog.querySelector("h2")
const qr = dialog.querySelector("img")
const address = dialog.querySelector("textarea")
const feedback = dialog.querySelector('[role="status"]')
const copyButton = dialog.querySelector(".copy")
const nativeShare = dialog.querySelector(".native-share")
let shareTitle

// The button itself shows a successful copy, so that message is for screen readers only.
function report(message, spokenOnly = false) {
  feedback.classList.toggle("sr-only", spokenOnly)
  feedback.textContent = message
}

if (dialog.showModal) {
  for (const button of document.querySelectorAll('[aria-controls="share"]')) {
    button.hidden = false
    button.addEventListener("click", () => {
      const link = button.closest(".link")?.querySelector("a")
      shareTitle = button.dataset.title ?? "Hummus on Rails"
      heading.textContent = button.getAttribute("aria-label")
      address.value = link?.href ?? address.defaultValue
      qr.hidden = Boolean(link)
      copyButton.textContent = "Copy link"
      report("")
      dialog.showModal()
    })
  }
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close()
  })
}

address.addEventListener("focus", () => address.select())
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(address.value)
    copyButton.textContent = "Link copied"
    report("Link copied", true)
  } catch {
    copyButton.textContent = "Copy link"
    address.focus()
    address.select()
    report("Copy the selected link manually.")
  }
})

if (navigator.share) {
  nativeShare.hidden = false
  nativeShare.addEventListener("click", async () => {
    try {
      await navigator.share({ title: shareTitle, url: address.value })
      dialog.close()
    } catch (error) {
      if (error.name !== "AbortError") report("Sharing unavailable. Try Copy link.")
    }
  })
}

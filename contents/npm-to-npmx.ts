import type { PlasmoCSConfig } from "plasmo"
import { createRegExp, exactly } from "magic-regexp"
import "./npm-to-npmx.css"

export const config: PlasmoCSConfig = {
  matches: ["https://npmjs.com/*", "https://*.npmjs.com/*"]
}

const SOURCE_HOST = "npmjs.com"
const TARGET_HOST = "npmx.dev"
const SOURCE_HOST_SUFFIX_REGEX = createRegExp(exactly(".npmjs.com").at.lineEnd())

const getRedirectUrl = (): string | null => {
  const url = new URL(window.location.href)
  const { hostname } = url

  if (hostname === SOURCE_HOST) {
    url.hostname = TARGET_HOST
    return url.toString()
  }

  if (!SOURCE_HOST_SUFFIX_REGEX.test(hostname)) {
    return null
  }

  url.hostname = hostname.replace(SOURCE_HOST_SUFFIX_REGEX, ".npmx.dev")
  return url.toString()
}

const addOverlayButton = () => {
  if (!getRedirectUrl() || document.getElementById("npm-to-npmx-button")) {
    return
  }

  const button = document.createElement("button")
  button.id = "npm-to-npmx-button"
  button.type = "button"
  button.className = "npm-to-npmx-button"
  button.setAttribute("aria-label", "Open this page on npmx.dev")

  const logo = document.createElement("img")
  logo.src = new URL("../assets/icon.png", import.meta.url).toString()
  logo.alt = ""
  logo.className = "npm-to-npmx-logo"
  logo.setAttribute("aria-hidden", "true")
  button.append(logo)

  button.addEventListener("click", () => {
    const targetUrl = getRedirectUrl()
    if (!targetUrl) {
      return
    }

    window.location.href = targetUrl
  })

  document.body.appendChild(button)
}

const init = () => {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addOverlayButton, {
      once: true
    })
    return
  }

  addOverlayButton()
}

init()

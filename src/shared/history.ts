/** Keeps the address and the Back button in step with what is open. */
export function setHash(id: string | null) {
  if (id) {
    // one history step for "something is open"; moving between items reuses it
    if (location.hash) history.replaceState(history.state, '', `#${id}`)
    else history.pushState({ opened: true }, '', `#${id}`)
  } else if (history.state?.opened) {
    // cleared first, so a second Escape cannot go back twice and leave the site
    history.replaceState(null, '')
    history.back()
  } else history.replaceState(null, '', location.pathname + location.search)
}

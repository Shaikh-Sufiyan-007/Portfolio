const INTRO_SESSION_KEY = 'sufiyan-portfolio-intro-seen-v1'

export function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1'
  } catch {
    return false
  }
}

export function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1')
  } catch {
    // Session storage can be unavailable in privacy-restricted contexts.
  }
}

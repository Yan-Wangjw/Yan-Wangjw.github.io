const root = document.documentElement
try {
  root.dataset.theme = localStorage.getItem('theme') || 'light'
} catch {
  root.dataset.theme = 'light'
}

document.addEventListener('DOMContentLoaded', () => {
  const language = document.querySelector('.language')
  const translations = Array.from(document.querySelectorAll('[data-en]'), el => {
    const attr = ['aria-label', 'alt', 'content'].find(name => el.hasAttribute(name))
    const original = attr ? el.getAttribute(attr) : el.textContent
    return english => {
      const text = english ? el.dataset.en : original
      if (attr) el.setAttribute(attr, text)
      else el.textContent = text
      if (el.hasAttribute('title')) el.title = text
    }
  })

  const filePreview = location.protocol === 'file:'
  const url = new URL(location.href)

  function applyLanguage(lang) {
    const english = lang === 'en'
    root.lang = english ? 'en' : 'zh-CN'
    translations.forEach(update => update(english))
    language.textContent = english ? '中' : 'EN'
    language.title = english ? 'Switch to Chinese' : '切换到英文'
    language.setAttribute('aria-label', language.title)

    // Local files may have separate storage per page. Carry the choice in links.
    if (filePreview) {
      document.querySelectorAll('a[href$=".html"], a[href*=".html?"]').forEach(link => {
        const url = new URL(link.href)
        url.searchParams.set('lang', root.lang)
        link.href = url.href
      })
    }
  }

  function restoreLanguage() {
    let lang = filePreview ? url.searchParams.get('lang') : null
    try {
      lang = lang || localStorage.getItem('language')
    } catch {
      // A local preview can still use the language in the link.
    }
    applyLanguage(lang)
  }

  restoreLanguage()
  window.addEventListener('pageshow', event => {
    if (event.persisted) restoreLanguage()
  })
  window.addEventListener('storage', event => {
    if (event.key === 'language') applyLanguage(event.newValue)
  })
  language.addEventListener('click', () => {
    applyLanguage(root.lang === 'en' ? 'zh-CN' : 'en')
    try {
      if (filePreview && url.searchParams.has('lang')) {
        url.searchParams.set('lang', root.lang)
        history.replaceState(null, '', url)
      }
      localStorage.setItem('language', root.lang)
    } catch {
      // Switching still works on this page without storage.
    }
  })

  const toggle = document.querySelector('.theme')
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', root.dataset.theme)
    } catch {
      // The theme still works with browser storage disabled.
    }
  })

  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const hero = document.querySelector('.identity')
  if (hero && matchMedia('(any-hover: hover)').matches) {
    const glow = document.createElement('div')
    glow.className = 'dot-glow'
    hero.prepend(glow)
    let frame = 0
    hero.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || reduced.matches) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const bounds = hero.getBoundingClientRect()
        glow.style.setProperty('--x', (event.clientX - bounds.left) + 'px')
        glow.style.setProperty('--y', (event.clientY - bounds.top) + 'px')
        glow.classList.add('visible')
      })
    })
    hero.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame)
      glow.classList.remove('visible')
    })
  }

  // A touch scroll triggers pointercancel, so only completed taps get a ring.
  document.addEventListener('pointerup', event => {
    if (event.pointerType !== 'touch' || !event.isPrimary || reduced.matches) return
    const ring = document.createElement('span')
    ring.className = 'tap-ring'
    ring.style.left = event.clientX + 'px'
    ring.style.top = event.clientY + 'px'
    document.body.append(ring)
    ring.animate([
      { transform: 'scale(.25)', opacity: .8 },
      { transform: 'scale(1)', opacity: 0 }
    ], { duration: 360, easing: 'ease-out' }).onfinish = () => ring.remove()
  })
})

const root = document.documentElement
try {
  root.dataset.theme = localStorage.getItem('theme') || 'light'
} catch {
  root.dataset.theme = 'light'
}

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('header button')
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

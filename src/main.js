import './style.css'
import { inject } from '@vercel/analytics'
import { siApplemusic, siInstagram, siSpotify, siTiktok, siYoutube, siYoutubemusic } from 'simple-icons'

inject()

// Shows hide themselves the day after their `iso` date (year-month-day).
// Leave `href` empty for no Tickets button; add a link to make it appear.
const ALL_SHOWS = [
  {
    iso: '2027-01-22',
    date: 'January 22nd',
    year: '2027',
    city: 'Madison, WI',
    venue: 'Info Coming Soon!',
    href: '',
  },
  {
    iso: '2027-4-14',
    date: 'April 14th',
    year: '2027',
    city: 'Milwaukee, WI',
    venue: 'Info Coming Soon!',
    href: '',
  },
  // {
  //   iso: '2026-10-18',
  //   date: 'Oct 18',
  //   year: '2026',
  //   city: 'Toronto, ON',
  //   venue: 'The Garrison',
  //   href: '#',
  // },
  // {
  //   iso: '2026-11-02',
  //   date: 'Nov 02',
  //   year: '2026',
  //   city: 'Brooklyn, NY',
  //   venue: 'Baby’s All Right',
  //   href: '#',
  // },
  // {
  //   iso: '2026-11-09',
  //   date: 'Nov 09',
  //   year: '2026',
  //   city: 'Philadelphia, PA',
  //   venue: 'Johnny Brenda’s',
  //   href: '#',
  // },
]

// Turns '2027-01-22' into 20270122 so dates can be compared as numbers.
const dayNumber = (iso) => iso.split('-').reduce((total, part) => total * 100 + Number(part), 0)
const today = dayNumber(
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date()),
)
const SHOWS = ALL_SHOWS.filter((show) => dayNumber(show.iso) >= today)

const TRACKS = [
  { title: 'Western Pines', href: 'https://open.spotify.com/track/62XEg3ZLaRMJpDsF6DkwB5?si=8e826590b8a84e1a' },
  { title: 'Mystery Girl', href: 'https://open.spotify.com/track/2sMm4j6ITGdJKhnmqk6k3D?si=0f4dd587f8194356' },
  { title: 'Nathan On The Couch', href: 'https://open.spotify.com/track/7Ki1VTYCQ2ucNZeYHfc438?si=6d0fdd6edfd94bb7' },
]

const MUSIC_LINKS = [
  { label: 'Spotify', href: 'https://open.spotify.com/artist/2FSa6XZPWe1MqPRXotMjge', icon: siSpotify },
  { label: 'Apple Music', href: 'https://music.apple.com/us/artist/the-sweeties/1792546727', icon: siApplemusic },
  { label: 'YouTube Music', href: 'https://music.youtube.com/@sweeetiesband', icon: siYoutubemusic },
]

const EMAIL = 'officialsweetiesband@gmail.com'

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/sweetiesband/', icon: siInstagram },
  { label: 'TikTok', href: 'https://www.tiktok.com/@sweetiesband', icon: siTiktok },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCip8baVM-5EE215Ct3uP9Nw', icon: siYoutube },
]

document.querySelector('#app').innerHTML = `
  <div class="noise" aria-hidden="true"></div>

  <header class="site-header" data-header>
    <a class="logo" href="#top">The Sweeties</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-nav-toggle>
      <span class="nav-toggle__label">Menu</span>
      <span class="nav-toggle__bars" aria-hidden="true"></span>
    </button>
    <nav id="site-nav" class="site-nav" data-nav>
      <a href="#listen">Music</a>
      <a href="#shows">Shows</a>
      <a href="#about">About</a>
      <a href="#connect">Connect</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero" aria-label="The Sweeties">
      <div class="hero__media">
        <img
          class="hero__image"
          src="/images/Sweeties-Spotify-Cover.jpg"
          alt="The Sweeties performing under stage lights"
          width="2400"
          height="1600"
          fetchpriority="high"
        />
        <div class="hero__scrim" aria-hidden="true"></div>
      </div>
      <div class="hero__content">
        <h1 class="hero__brand">The Sweeties</h1>
        <div class="hero__actions">
          <a class="btn btn--primary" href="#listen">Listen Now</a>
        </div>
      </div>
      <a class="hero__scroll" href="#listen" aria-label="Scroll to latest release">
        <span>Scroll</span>
      </a>
    </section>

    <section id="listen" class="section release" data-reveal>
      <div class="section__head">
        <p class="eyebrow">Stream our Latest Release</p>
        <h2>Western Pines</h2>
        <p class="section__lede">Yearn for the pines.</p>
      </div>
      <div class="release__layout">
        <figure class="release__cover">
          <img
            src="/images/WesternPines.png"
            alt="Cover art for Static Between Stations"
            width="1200"
            height="1200"
            loading="lazy"
          />
        </figure>
        <div class="release__meta">
          <dl class="release__facts">
            <div>
              <dt>Released</dt>
              <dd>March 8, 2026</dd>
            </div>
            <div>
              <dt>Format</dt>
              <dd>Digital</dd>
            </div>
            <div>
              <dt>Label</dt>
              <dd>Independent</dd>
            </div>
          </dl>
          <ol class="tracklist">
            ${TRACKS.map(
              (track, i) => `
              <li>
                <a href="${track.href}" aria-label="Play ${track.title} on Spotify" rel="noopener noreferrer" target="_blank">
                  <span>${String(i + 1).padStart(2, '0')}</span> ${track.title}
                </a>
              </li>
            `,
            ).join('')}
          </ol>
          <div class="release__links">
            ${MUSIC_LINKS.map(
              (link) => `
              <a class="icon-link" href="${link.href}" aria-label="Listen on ${link.label}" rel="noopener noreferrer" target="_blank">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${link.icon.path}" /></svg>
              </a>
            `,
            ).join('')}
          </div>
        </div>
      </div>
    </section>

    <section id="shows" class="section shows" data-reveal>
      <div class="section__head">
        <p class="eyebrow">Where you can see us</p>
        <h2>Upcoming Shows</h2>
        ${SHOWS.length ? '' : '<p class="section__lede">No shows announced yet, check back soon!</p>'}
      </div>
      ${
        SHOWS.length
          ? `<ul class="show-list">
        ${SHOWS.map(
          (show) => `
          <li class="show-list__item">
            <time datetime="${show.iso}">
              <span class="show-list__date">${show.date}</span>
              <span class="show-list__year">${show.year}</span>
            </time>
            <div class="show-list__where">
              <span class="show-list__city">${show.city}</span>
              <span class="show-list__venue">${show.venue}</span>
            </div>
            ${show.href ? `<a class="show-list__tickets" href="${show.href}">Tickets</a>` : ''}
          </li>
        `,
        ).join('')}
      </ul>`
          : ''
      }
      <figure class="shows__video">
        <video
          controls
          playsinline
          preload="metadata"
          src="/images/BuddyHolly.mp4"
        >
          Your browser does not support the video tag.
        </video>
        <figcaption>Join us in the crowd!</figcaption>
      </figure>
    </section>

    <section id="about" class="section about" data-reveal>
      <div class="about__copy">
        <p class="eyebrow">The Band</p>
        <h2>The Sweeties</h2>
        <p>
          The Sweeties are a Milwaukee/Madison-based indie-rock band consisting of rhythm guitarist and vocalist Tanner Sweet, lead guitarist Tristan Vue, bassist Zach Fernandez, and drummer Everett Benzel.
          Formed in 2024 as a mix of beginners and experienced musicians, the band has honed their craft in local basements, bars, and backyards across Milwaukee and Madison!
          From their first single "Nathan on the Couch" to the latest release "Western Pines", they hope to bring the DIY spirit onto the live stage.
        </p>
      </div>
      <figure class="about__media">
        <img
          src="/images/puddlerslive.jpg"
          alt="Close-up of a guitar and microphone on a dimly lit stage"
          width="1600"
          height="1067"
          loading="lazy"
        />
      </figure>
    </section>

    <section id="connect" class="section connect" data-reveal>
      <div class="connect__top">
        <div class="connect__copy">
          <div class="section__head">
            <p class="eyebrow">Connect With Us</p>
            <h2>Find The Sweeties</h2>
            <p class="section__lede">New releases, show times, booking, and fun clips!</p>
          </div>
          <ul class="social-list">
            ${SOCIALS.map(
              (s) => `
              <li>
                <a class="icon-link" href="${s.href}" aria-label="The Sweeties on ${s.label}" rel="noopener noreferrer" target="_blank">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${s.icon.path}" /></svg>
                </a>
              </li>
            `,
            ).join('')}
          </ul>
          <button class="connect__mail" type="button" aria-label="Copy email address ${EMAIL}" data-copy-email>${EMAIL}</button>
        </div>
        <figure class="connect__media">
          <img
            src="/images/zachbass.jpg"
            alt="Zach playing bass outdoors at dusk next to a drum kit under string lights"
            width="1200"
            height="1200"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p class="site-footer__brand">The Sweeties</p>
    <p class="site-footer__copy">© ${new Date().getFullYear()} The Sweeties. All rights reserved.</p>
  </footer>

  <div class="toast" role="status" data-toast></div>
`

const header = document.querySelector('[data-header]')
const nav = document.querySelector('[data-nav]')
const navToggle = document.querySelector('[data-nav-toggle]')

navToggle?.addEventListener('click', () => {
  const open = document.body.classList.toggle('nav-open')
  navToggle.setAttribute('aria-expanded', String(open))
})

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    document.body.classList.remove('nav-open')
    navToggle?.setAttribute('aria-expanded', 'false')
  })
})

const toast = document.querySelector('[data-toast]')
let toastTimer

document.querySelector('[data-copy-email]')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(EMAIL)
  } catch {
    // Copying was blocked by the browser, so open an email instead.
    window.location.href = `mailto:${EMAIL}`
    return
  }
  toast.textContent = 'Copied to clipboard'
  toast.classList.add('is-visible')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 1800)
})

const onScroll = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 40)
}

window.addEventListener('scroll', onScroll, { passive: true })
onScroll()

const revealEls = document.querySelectorAll('[data-reveal]')
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )
  revealEls.forEach((el) => observer.observe(el))
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'))
}

requestAnimationFrame(() => {
  document.body.classList.add('is-ready')
})

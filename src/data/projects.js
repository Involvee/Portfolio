// All screenshots, resolved by Vite: { '../assets/work/name.webp': url }
const files = import.meta.glob('../assets/work/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})
const img = (name) => files[`../assets/work/${name}.webp`]

// Every full-page screenshot is 1200px wide, so only the height is stored.
const page = (name, height, label) => ({ src: img(name), width: 1200, height, label })

const site = (repo) => ({
  live: `https://involvee.github.io/${repo}/`,
  code: `https://github.com/Involvee/${repo}`,
})

/**
 * To add a project: put screenshots into src/assets/work and add an object here.
 * `featured: true` puts it into the large cards; the first of them gets the biggest one.
 */
export const projects = [
  {
    id: 'silent-wallet',
    title: 'Silent Wallet',
    kind: 'Product landing page',
    origin: 'Freelance client',
    featured: true,
    summary:
      'A landing page for a non-custodial crypto wallet, where the interface of the app is shown through scroll animation.',
    built: [
      'Scroll-driven scenes with GSAP and ScrollTrigger',
      'A long page of features, ecosystem and key elements in one visual system',
      'FAQ, a slide-out menu and a contact form in a modal window',
    ],
    stack: ['HTML', 'SCSS', 'JavaScript', 'GSAP', 'ScrollTrigger', 'Fancybox'],
    cover: img('silent-wallet-cover'),
    pages: [page('silent-wallet-page', 5120, 'Landing page')],
    ...site('SilentWallet'),
  },
  {
    id: 'filmberry',
    title: 'Filmberry',
    kind: 'Movie catalogue',
    origin: 'Personal project',
    featured: true,
    summary:
      'A catalogue of movies and TV series on live data from the TMDB API, with ratings, cast, trailers and recommendations.',
    built: [
      'Movie and TV lists requested from the TMDB API, with category tabs, page controls and loading states',
      'A details view with description, cast, genres, director, trailer and similar titles',
      'Carousels that go from eight cards on a wide screen to two on a phone',
    ],
    stack: ['HTML', 'SCSS', 'JavaScript', 'TMDB API', 'jQuery', 'Slick'],
    cover: img('filmberry-cover'),
    pages: [page('filmberry-page', 1654, 'Home'), page('filmberry-details', 1878, 'Movie details')],
    ...site('Filmberry-movie-app'),
  },
  {
    id: 'shiply',
    title: 'Shiply',
    kind: 'Logistics dashboard',
    origin: 'Personal project',
    featured: true,
    summary:
      'A weekly planner for cargo shipments: orders by day, progress of each application and monthly income.',
    built: [
      'A week board with shipments and applications in seven day columns',
      'A date picker written from scratch in JavaScript, with no calendar library',
      'An order form where product rows are added and removed on the fly',
    ],
    stack: ['HTML', 'SCSS', 'JavaScript', 'WOW.js'],
    cover: img('shiply-cover'),
    pages: [
      page('shiply-applications', 1017, 'Applications'),
      page('shiply-shipment', 1017, 'Shipment'),
      page('shiply-statistics', 836, 'Statistics'),
    ],
    ...site('Cargo'),
  },
  {
    id: 'armani',
    title: 'Armani',
    kind: 'Restaurant and delivery',
    origin: 'Freelance client',
    summary:
      'A website for a restaurant with pizza, rolls and Armenian cuisine: promotions, a full menu and a basket.',
    built: [
      'A home page with promotions and a separate menu page with categories and filters',
      'A basket that is filled straight from the dish cards',
      'Spicy, vegan and new labels that a dish card gets from its data attribute',
    ],
    stack: ['HTML', 'SCSS', 'JavaScript', 'jQuery', 'Slick'],
    cover: img('armani-cover'),
    pages: [page('armani-page', 1916, 'Home'), page('armani-menu', 1308, 'Menu')],
    ...site('Armani'),
  },
  {
    id: 'el-dacha',
    title: 'El Dacha',
    kind: 'Construction company',
    origin: 'Personal project',
    summary: 'A landing page for a builder of country houses, with a price calculator and a map of land plots.',
    built: [
      'A calculator that updates the price from the floor area and number of floors',
      'House cards that open in a modal window',
      'A map of building plots with tooltips',
    ],
    stack: ['HTML', 'SCSS', 'JavaScript', 'Tippy.js', 'Animate.css'],
    cover: img('el-dacha-cover'),
    pages: [page('el-dacha-page', 4316, 'Landing page')],
    ...site('El-Dacha-landing-page'),
  },
  {
    id: 'jean-semenov',
    title: 'Jean Semenov & Co',
    kind: 'Law firm',
    origin: 'Freelance client',
    summary: 'A website for a law firm that works with US visas, immigration and Russian law.',
    built: [
      'A structure that keeps dozens of legal services easy to scan',
      'Price cards with a list of what each service includes',
      'Request forms in modal windows',
    ],
    stack: ['HTML', 'SCSS', 'JavaScript'],
    cover: img('jean-semenov-cover'),
    pages: [page('jean-semenov-page', 5120, 'Home')],
    ...site('Jean-semenov'),
  },
  {
    id: 'gtech',
    title: 'Gtech',
    kind: 'Mining service',
    origin: 'Personal project',
    summary: 'A landing page for a crypto mining provider, built around large space illustrations.',
    built: [
      'Illustrated sections that keep text readable over dark artwork',
      'Blocks that appear on scroll with WOW.js',
      'A mobile menu and smooth scrolling to sections',
    ],
    stack: ['HTML', 'SCSS', 'JavaScript', 'WOW.js'],
    cover: img('gtech-cover'),
    pages: [page('gtech-page', 4702, 'Landing page')],
    ...site('Gtech-landing-page'),
  },
  {
    id: 'crypto-arcade',
    title: 'Crypto Arcade',
    kind: 'Gaming platform',
    origin: 'Freelance client',
    summary: 'A landing page in the style of an eighties arcade for a platform that joins games and tokens.',
    built: [
      'Pixel type, a neon grid and retro windows carried through the whole page',
      'Elements that appear on scroll with WOW.js',
      'A sticky header, a mobile menu and smooth scrolling to sections',
    ],
    stack: ['HTML', 'SCSS', 'JavaScript', 'WOW.js'],
    cover: img('arcade-cover'),
    pages: [page('arcade-page', 4706, 'Landing page')],
    ...site('Arcade'),
  },
  {
    id: 'console-2048',
    title: '2048 in C++',
    kind: 'Console game',
    origin: 'Exam project',
    summary: 'The classic 2048 puzzle in a terminal, written in C++ as an exam project.',
    built: [
      'Merging logic that follows the original game',
      'Score, undo of the last move and custom colours',
      'A menu controlled from the keyboard',
    ],
    stack: ['C++', 'Visual Studio'],
    cover: img('2048-cover'),
    pages: [
      page('2048-game', 675, 'Game'),
      page('2048-menu', 675, 'Menu'),
      page('2048-over', 675, 'Game over'),
      page('2048-info', 675, 'Information'),
    ],
    code: 'https://github.com/Involvee/Simple-Console-2048-game',
  },
]

export const caseHref = (project) => `#work-${project.id}`
export const findByHash = (hash) => projects.find((project) => caseHref(project) === hash)

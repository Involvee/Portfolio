const paths = {
  right: 'M3 8h10M9 4l4 4-4 4',
  down: 'M8 3v10M4 9l4 4 4-4',
  up: 'M8 13V3M4 7l4-4 4 4',
  out: 'M4 12l8-8M6 4h6v6',
  code: 'M5 4L1 8l4 4M11 4l4 4-4 4M9.5 2.5l-3 11',
  box: 'M8 1l6 3.5v7L8 15l-6-3.5v-7zM2 4.5L8 8l6-3.5M8 8v7',
  folder: 'M1.5 3h4.5l1.5 2h7v8.5h-13zM1.5 7.5h13',
}

export default function Icon({ name }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

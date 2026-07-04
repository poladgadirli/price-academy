import { NavLink, Outlet } from 'react-router-dom'

const navigationItems = [
  { label: 'Home', path: '/' },
  { label: 'Programs', path: '/programs' },
  { label: 'Teachers', path: '/teachers' },
  { label: 'Lesson Samples', path: '/lesson-samples' },
  { label: 'Contact', path: '/contact' },
]

function RootLayout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <NavLink className="site-logo" to="/" aria-label="Price Academy home">
          Price Academy
        </NavLink>

        <nav className="site-nav" aria-label="Main navigation">
          {navigationItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'
              }
              end={item.path === '/'}
              key={item.path}
              to={item.path}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="site-main">
        <Outlet />
      </main>
    </div>
  )
}

export default RootLayout

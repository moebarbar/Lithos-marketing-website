import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'
import Grain from './Grain'
import ScrollProgress from './ScrollProgress'
import { applyPageMeta } from '../seo'

/** Resets scroll and updates page metadata whenever the route changes. */
function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    applyPageMeta(pathname)
  }, [pathname])
  return null
}

export default function Layout() {
  return (
    <div
      className="min-h-screen bg-black text-white tracking-[-0.02em]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <RouteEffects />
      <ScrollProgress />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Grain />
    </div>
  )
}

import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'


function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-grow w-full pt-16 lg:pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
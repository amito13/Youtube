import { useState } from 'react'
import Video from './Component/Video'
import './App.css'

function App() {
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="logo">YouTube</div>

          <div className="search">
            <input aria-label="Search" placeholder="Search" />
            <button className="search-btn">🔍</button>
          </div>

          <div className="actions">
            <button className="icon">☰</button>
            <button className="avatar">U</button>
          </div>
        </div>
      </header>

      <div className="app-layout">
        <aside className="sidebar">
          <nav>
            <ul>
              <li className="active">Home</li>
              <li>Explore</li>
              <li>Subscriptions</li>
              <li>Library</li>
            </ul>
          </nav>
        </aside>

        <main className="content">
          <Video />
        </main>
      </div>
    </>
  )
}

export default App

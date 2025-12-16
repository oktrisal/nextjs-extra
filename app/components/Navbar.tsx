import React from 'react'

export default function Navbar() {
  return (
    <div className = " py-2 justify-center text-center w-full h-[10vh] bg-slate-400">
        Navbar
        <div className = " flex gap-4 mx-3">
            <a href ="http://localhost:3000/"> Home</a>
            <a href ="http://localhost:3000/about"> About</a>
            <a href ="http://localhost:3000/contact"> Contact</a>
        </div>
    </div>
  )
}

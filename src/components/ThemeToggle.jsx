import React from 'react'


export default function ThemeToggle() {
const toggle = () => {
const isDark = document.documentElement.classList.toggle('dark')
localStorage.setItem('theme', isDark ? 'dark' : 'light')
}


return (
<button aria-label="Toggle theme" className="theme-toggle" onClick={toggle}>
🌓
</button>
)
}
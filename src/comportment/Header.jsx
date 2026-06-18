import React from 'react'

const Header = () => {
  return (
    <header id='header'>
        <h1 className='logo'><a href="/">Logo</a></h1>
        <nav className='nav'>
            <ul>
                <li><a href="/SubView">menu1</a></li>
                <li><a href="/SubView2">menu2</a></li>
                <li><a href="">menu3</a></li>
                <li><a href="">menu4</a></li>
            </ul>
        </nav>
    </header>
  )
}

export default Header

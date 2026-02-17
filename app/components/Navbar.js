"use client"
import React from 'react'
import Link from 'next/link'
import { useSession, signIn, signOut } from 'next-auth/react'
import { useState } from 'react'
import LogoutButton from './logout'
function Navbar() {
  const { data: session } = useSession()
  const [showDropdown, setShowDropdown] = useState(false);
  return (
    <> {session &&
      <nav className='bg-gray-900 text-white flex px-4 justify-between items-center h-14'>
        <Link href="/" className='logo font-stretch-50% flex gap-2 justify-center items-center-safe'>GetMeMoney <span className='pb-2'><img src="/tea.gif" alt="" width={20} height={20} /></span></Link>
        {/* <ul className='flex justify-between gap-4'>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Login</li>
            </ul> */}
        <div className='relative'>
          <button onBlur={() => setTimeout(() =>{setShowDropdown(false)}, 100)} onClick={() => {setShowDropdown(!showDropdown)}} id="dropdownDefaultButton" data-dropdown-toggle="dropdown" className="relative inline-flex items-center justify-center text-white bg-blue-700 box-border border border-transparent hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 shadow-xs font-medium leading-5 rounded-xl text-sm px-2.5 py-2 focus:outline-none mx-4" type="button">
            Welcome {session.user.name}
            <svg className="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
          </button>
          <div id="dropdown" className={`z-10 ${showDropdown?"": "hidden"} absolute left-16 bg-gray-800 border-0 rounded-xl shadow-lg w-44 mt-2`}>
            <ul className="p-2 text-sm font-medium text-center" aria-labelledby="dropdownDefaultButton">
              <li>
                <Link href="/dashboard" className="inline-flex items-center w-full p-2 hover:bg-gray-700 hover:rounded">Dashboard</Link>
              </li>
              <li>
                <Link href={`/${session.user.name}`} className="inline-flex items-center w-full p-2 hover:bg-gray-700 hover:rounded">Your Page</Link>
              </li>
              <li>
                <LogoutButton />
              </li>
            </ul>
          </div>
          
        </div>
      </nav>}
      {!session && 
        <nav className='bg-gray-900 text-white flex px-4 justify-between items-center h-14'>
          <Link href="/" className='logo font-stretch-50% flex gap-2 justify-center items-center-safe'>GetMeMoney <span className='pb-2'><img src="/tea.gif" alt="" width={20} height={20} /></span></Link>
          {/* <ul className='flex justify-between gap-4'>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Login</li>
            </ul> */}
          <div>
            <Link href="/login">
              <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 pt-2 text-center leading-5 rounded-xl">Login</button>
            </Link>
          </div>
        </nav>}
    </>
  )
}

export default Navbar

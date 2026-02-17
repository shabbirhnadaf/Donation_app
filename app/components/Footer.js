import React from 'react'

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className='bg-gray-900 text-white flex px-4 justify-center items-center h-8'>
        <p>© {currentYear} Donation Web App. All rights reserved.</p>
    </footer>
  )
}

export default Footer

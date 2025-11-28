import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Header = () => {
  return (
    <>
      <nav>
        <div>
            {/* logo */}
            <Link href={'/'} className='flex items-center'>
            <Image src="/spott.png" alt='Spott logo ' width={500} height={500} className='w-full h-11' priority/>
            {/* Pro badge */}
            </Link>

            {/* Search & location desktop only */}

            {/* Right side actions */}
        </div>

        {/* Mobile search and location */}
      </nav>

      {/* Modals */}

    </>
  )
}

export default Header
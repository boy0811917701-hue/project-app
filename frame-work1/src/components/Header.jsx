import React from 'react'

const Header = () => {
  return (
    <div>
      <Header className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">lyf</h1>
              <p className="text-blue-100 text-sm mt-1">สวัสดีครับ</p>
            </div>

            <nav>
              <ul className="flex space-x-6">
                <li><a href="/" className="hover:text-blue-200">Home</a></li>
                <li><a href="/about" className="hover:text-blue-200">About</a></li>
                <li><a href="/contact" className="hover:text-blue-200">Contact</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </Header>
    </div>
  )
}

export default Header
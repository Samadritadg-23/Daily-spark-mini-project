import React from 'react'
import { Link } from "react-router-dom"

function Navbar({likeNo}) {
    return (
        <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100 shadow-sm">
            {/* TITLE */}
            <div className="flex items-center">
                <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent uppercase">
                    Daily Spark
                </h1>
            </div>


            <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                    <i className="fa-solid fa-heart text-xl text-fuchsia-500"></i>
                    <span className="font-bold text-gray-800">{likeNo}</span>
                </div>


                <Link to="/liked" className="text-sm font-semibold text-gray-400 hover:text-fuchsia-600 transition-colors duration-200 border-l pl-6 border-gray-200 uppercase tracking-widest">
                    All Liked Quotes
                </Link>

            </div>
        </nav>
    )
}

export default Navbar
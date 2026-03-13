import React from 'react'
import { useEffect, useState } from 'react'

function Card({ likedQuotes, setLikedQuotes }) {
    const [quoteNo, setQuoteNo] = useState(1)
    const [currquote, setcurrquote] = useState({ quote: "", author: "" })

    async function getQuotes() {
        let response = await fetch(`https://dummyjson.com/quotes/${quoteNo}`)
        let data = await response.json()
        setcurrquote({
            quote: data.quote,
            author: data.author
        })
    }

    useEffect(() => {
        getQuotes()
    }, [quoteNo])

    function newquote() {
        if (quoteNo === 1454) {
            setQuoteNo(1)
        } else {
            setQuoteNo(quoteNo + 1)
        }
    }

    function addToLiked() {
        setLikedQuotes(prev => {
            if (prev.some(q => q.quote === currquote.quote)) {
                return prev
            }
            return [...prev, currquote]
        })
    }

    return (
        <div className="flex justify-center items-center p-6">
            <div className="max-w-md w-full bg-white/70 backdrop-blur-md border border-white/20 shadow-2xl rounded-3xl p-8 text-center transition-transform hover:scale-[1.01]">
                
                <p className="text-xs font-bold tracking-[0.2em] text-purple-500 uppercase mb-4">
                    Fuel your mind with inspiration
                </p>

                {/* Quote Text */}
                <h2 className="text-2xl md:text-3xl font-serif italic text-slate-800 mb-2 leading-relaxed">
                    "{currquote.quote}"
                </h2>

                {/* Author Text - Positioned right below the quote */}
                <p className="text-slate-500 font-medium mb-8 italic text-sm">
                    — {currquote.author}
                </p>

                <button 
                    onClick={newquote} 
                    className="w-full bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-purple-200 hover:shadow-purple-300 hover:brightness-110 transition-all duration-300 active:scale-95"
                >
                    See New Quote
                </button>

                <div className="mt-6 flex justify-center">
                    <button 
                        onClick={addToLiked}
                        className="flex items-center space-x-2 text-slate-400 hover:text-red-500 transition-colors group"
                    >
                        <i className={`fa-solid fa-heart transition-transform group-hover:scale-110 ${likedQuotes.some(q => q.quote === currquote.quote) ? 'text-red-500' : ''}`}></i>
                        <span className="text-sm font-medium">Click to like</span>
                    </button>
                </div>

            </div>
        </div>
    )
}

export default Card
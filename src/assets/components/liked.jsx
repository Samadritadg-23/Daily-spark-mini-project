import React from 'react'

function Liked({ likedQuotes, setlikedQuotes }) {
    
    function removeQuote(index) {
        setlikedQuotes(prev => prev.filter((_, i) => i !== index))
    }


    return (
        <div className="max-w-5xl mx-auto p-6 mt-10">
            
            <div className="mb-8 flex items-center justify-between px-4">
                <h2 className="text-3xl font-black text-slate-800 tracking-tight">
                    Your <span className="text-fuchsia-600">Saved</span> Sparks
                </h2>
                <span className="bg-fuchsia-100 text-fuchsia-600 px-4 py-1 rounded-full text-sm font-bold shadow-sm">
                    {likedQuotes.length} Quotes
                </span>
            </div>

            
            <div className="overflow-hidden rounded-[2rem] border border-white/50 bg-white/70 backdrop-blur-xl shadow-2xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-purple-100 bg-purple-50/50">
                            <th className="px-8 py-5 text-sm font-bold uppercase tracking-widest text-purple-600">Quote</th>
                            <th className="px-8 py-5 text-sm font-bold uppercase tracking-widest text-purple-600 w-1/4">Author</th>
                            <th className="px-8 py-5 text-sm font-bold uppercase tracking-widest text-purple-600 w-20 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-50">
                        {likedQuotes.map((item, index) => (
                            <tr
                                key={item.quote}
                                className="hover:bg-white/50 transition-colors duration-200 group"
                            >   
                                {/* Quote */}
                                <td className="px-8 py-6">
                                    <p className="text-lg font-serif italic text-slate-700 leading-relaxed group-hover:text-fuchsia-900 transition-colors">
                                        "{item.quote}"
                                    </p>
                                </td>

                                {/* Author */}
                                <td className="px-8 py-6">
                                    <div className="flex items-center space-x-2">
                                        <span className="h-1 w-4 bg-fuchsia-400 rounded-full"></span>
                                        <span className="font-bold text-slate-600 tracking-wide">
                                            {item.author}
                                        </span>
                                    </div>
                                </td>

                                {/* Column 3: Delete Action */}
                                <td className="px-8 py-6 text-center">
                                    <button
                                        onClick={() => removeQuote(index)}
                                        className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-300"
                                        title="Remove from likes"
                                    >
                                        <i className="fa-solid fa-trash-can text-lg"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {likedQuotes.length === 0 && (
                    <div className="p-20 text-center">
                        <i className="fa-solid fa-heart-crack text-4xl text-slate-200 mb-4"></i>
                        <p className="text-slate-400 font-medium">No liked quotes yet.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Liked
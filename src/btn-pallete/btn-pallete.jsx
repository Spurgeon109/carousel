export function btn(){
    return <>
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl">
        
        {/* Primary Button */}
        <div className="flex flex-col items-center gap-4">
          <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 active:scale-95">
            Primary Button
          </button>
          <p className="text-gray-300 text-sm">Gradient with hover effect</p>
        </div>

        {/* Secondary Button */}
        <div className="flex flex-col items-center gap-4">
          <button className="px-8 py-3 border-2 border-purple-500 text-purple-400 font-semibold rounded-lg hover:bg-purple-500 hover:text-white transition-all duration-200 active:scale-95">
            Secondary Button
          </button>
          <p className="text-gray-300 text-sm">Outlined with hover fill</p>
        </div>

        {/* Success Button */}
        <div className="flex flex-col items-center gap-4">
          <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-200 active:scale-95">
            Success Button
          </button>
          <p className="text-gray-300 text-sm">Vibrant green gradient</p>
        </div>

        {/* Danger Button */}
        <div className="flex flex-col items-center gap-4">
          <button className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-200 active:scale-95">
            Danger Button
          </button>
          <p className="text-gray-300 text-sm">Bold red with shadow</p>
        </div>

        {/* Dark Button */}
        <div className="flex flex-col items-center gap-4">
          <button className="px-8 py-3 bg-slate-700 text-white font-semibold rounded-lg border border-slate-600 hover:bg-slate-600 hover:border-slate-500 transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95">
            Dark Button
          </button>
          <p className="text-gray-300 text-sm">Subtle and sophisticated</p>
        </div>

        {/* Icon-like Button with Rounded */}
        <div className="flex flex-col items-center gap-4">
          <button className="p-4 bg-gradient-to-br from-orange-400 to-red-500 text-white rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-200 active:scale-95">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L9 4.414V16a1 1 0 102 0V4.414l6.293 6.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
          </button>
          <p className="text-gray-300 text-sm">Circular icon button</p>
        </div>

        {/* Loading Button */}
        <div className="flex flex-col items-center gap-4">
          <button className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Loading
          </button>
          <p className="text-gray-300 text-sm">With animated spinner</p>
        </div>

        {/* Soft Button */}
        <div className="flex flex-col items-center gap-4">
          <button className="px-8 py-3 bg-blue-100 text-blue-600 font-semibold rounded-full hover:bg-blue-200 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg">
            Soft Button
          </button>
          <p className="text-gray-300 text-sm">Soft color palette</p>
        </div>

        {/* Large Full Width Button */}
        <div className="flex flex-col items-center gap-4 md:col-span-2 lg:col-span-1">
          <button className="w-full px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-200 active:scale-95">
            Large Button
          </button>
          <p className="text-gray-300 text-sm">Bold and prominent</p>
        </div>

      </div>
    </div>
    </>
}
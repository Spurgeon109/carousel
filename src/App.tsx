import { useState } from 'react'
import './App.css'
import { Container } from './container/container'

function App() {
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState<string>('')
  const [dragActive, setDragActive] = useState(false)
  const [showCarousel, setShowCarousel] = useState(false)
  const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp', 'image/svg+xml']
  const MAX_FILE_SIZE = 5 * 1024 * 1024 


  const handleFileSelect = (fileList: FileList | null) => {
    const selectedFiles = Array.from(fileList || [])
    setError('')
    
    const validFiles: File[] = []
    
    for (const file of selectedFiles) {
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        setError(`${file.name} is not a valid image type. Allowed: PNG, JPEG, GIF, WebP, SVG`)
        continue
      }
      
      if (file.size > MAX_FILE_SIZE) {
        setError(`${file.name} is too large. Maximum size: 5MB`)
        continue
      }
      
      validFiles.push(file)
    }
    
    setFiles(validFiles)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files)
  }

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    handleFileSelect(e.dataTransfer.files)
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-12 text-center">Image Carousel</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Random Carousel Button */}
          <div className="flex flex-col justify-center items-center p-8 bg-linear-to-br from-blue-600 to-blue-800 rounded-2xl shadow-2xl hover:shadow-blue-500/50 transition-all duration-300">
            <svg className="w-16 h-16 text-white mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <h2 className="text-2xl font-bold text-white mb-2">Random Carousel</h2>
            <p className="text-blue-100 text-center mb-6">Generate a carousel with random images</p>
            <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg shadow-lg hover:scale-105 transition-all duration-200 active:scale-95">
              Generate
            </button>
          </div>

          {/* Upload Section */}
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold text-white mb-4">Upload Images</h2>
            
            {/* Drag & Drop Area */}
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`relative p-8 border-3 border-dashed rounded-2xl transition-all duration-300 cursor-pointer ${
                dragActive
                  ? 'border-blue-400 bg-blue-500/10 shadow-lg shadow-blue-500/50'
                  : 'border-gray-400 bg-slate-800/50 hover:border-blue-300 hover:bg-slate-800/70'
              }`}
            >
              <input
                type="file"
                multiple
                accept=".png,.jpeg,.jpg,.gif,.webp,.svg"
                onChange={handleChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              
              <div className="text-center pointer-events-none">
                <svg className="w-12 h-12 text-blue-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="text-white font-semibold mb-1">Drag and drop your images</p>
                <p className="text-gray-300 text-sm">or click to browse</p>
                <p className="text-gray-400 text-xs mt-2">PNG, JPEG, GIF, WebP, SVG (Max 5MB)</p>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-3 bg-red-500/20 border border-red-500 rounded-lg">
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            )}

            {/* File Count */}
            {files.length > 0 && (
              <p className="mt-4 text-green-400 font-semibold">✓ {files.length} image(s) selected</p>
            )}

            {/* Submit Button */}
            <button onClick={()=> setShowCarousel(true)} disabled={files.length <= 1} className="mt-6 px-8 py-3 bg-linear-to-r from-green-500 to-emerald-500 text-white font-bold rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
              Submit {files.length > 0 && `(${files.length})`}
            </button>
          </div>
        </div>

       
      </div>
      <div>
        {
          showCarousel && <Container files={files}></Container>
        }
      </div>
    </div>
  )
}

export default App

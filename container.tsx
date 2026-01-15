import { useState, useEffect } from 'react'

interface TransformedImage {
    url: string
    name: string
    size: string
    type: string
}

interface ContainerProps {
    files: File[]
}

export function Container(props: ContainerProps) {
    const [images, setImages] = useState<TransformedImage[]>([])
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        const transformFiles = async () => {
            const transformed: TransformedImage[] = []
            for (const file of props.files) {
                const url = await new Promise<string>((resolve) => {
                    const reader = new FileReader()
                    reader.onload = (e) => resolve(e.target?.result as string)
                    reader.readAsDataURL(file)
                })
                transformed.push({url, name: file.name, size: `${(file.size / 1024).toFixed(2)} KB`,type: file.type})
            }
            setImages(transformed)
        }
        transformFiles()
    }, [props.files])
    useEffect(() => {
  if (images.length === 0) return

  const interval = setInterval(() => {
    setCurrentIndex(prev =>
      (prev + 1) % images.length
    )
  }, 1000)

  return () => clearInterval(interval)
}, [images.length])
    if (images.length === 0) {
        return <div className="text-white text-center">Loading images...</div>
    }


    return (
        <div className="mt-12 flex items-center justify-center w-full h-full">
            <div className="flex items-center justify-between gap-6 w-100 h-100">
                    <button className="w-12 h-12 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold transition-all duration-200 hover:scale-110">
                        &#8249;
                    </button>
                    <button className="w-12 h-12 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold transition-all duration-200 hover:scale-110">
                        &#8250;
                    </button>
                    <div className='absolute ml-12'>
                        {<img width='300px' height='300px' src={images[currentIndex].url}></img>}
                    </div>
            </div>
        </div>
    )
}
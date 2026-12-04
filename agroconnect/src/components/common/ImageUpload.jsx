import { useRef } from 'react'
import { Upload, X } from 'lucide-react'

export default function ImageUpload({ images, setImages }) {
  const inputRef = useRef(null)
  const addFiles = (files) => {
    const valid = [...files].filter((file) => file.type.startsWith('image/') && file.size <= 4*1024*1024).slice(0,4-images.length)
    valid.forEach((file) => {
      const reader = new FileReader()
      reader.onload = () => setImages((current)=>[...current,reader.result].slice(0,4))
      reader.readAsDataURL(file)
    })
  }
  return <div>
    <div className="upload-area" onDragOver={(e)=>e.preventDefault()} onDrop={(e)=>{e.preventDefault();addFiles(e.dataTransfer.files)}} onClick={()=>inputRef.current?.click()}>
      <Upload size={28}/><strong>Drop crop images here</strong><span>or click to browse · JPG, PNG · up to 4 MB</span>
      <input ref={inputRef} type="file" accept="image/*" multiple hidden onChange={(e)=>addFiles(e.target.files)}/>
    </div>
    {images.length>0 && <div className="image-previews">{images.map((image,index)=><div key={index}><img src={image} alt={`Preview ${index+1}`}/><button type="button" onClick={()=>setImages((current)=>current.filter((_,i)=>i!==index))}><X size={16}/></button></div>)}</div>}
  </div>
}

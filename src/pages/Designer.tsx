import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { Canvas as FabricCanvas } from 'fabric'
import { Download, ImagePlus, Plus, RotateCcw, RotateCw, Save, Trash2 } from 'lucide-react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import './Designer.css'

type Side = 'Front' | 'Back'
const WIDTH = 520
const HEIGHT = 580
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024
const PRINTABLE_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']

function ShirtMockup({ colour, side, svgRef }: { colour: string; side: Side; svgRef: React.RefObject<SVGSVGElement | null> }) {
  return <svg ref={svgRef} className="shirt-artboard" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`${side} view of T-shirt mockup`} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id={`fabric-${side}`} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor={colour} stopOpacity=".96"/>
        <stop offset=".48" stopColor={colour}/>
        <stop offset="1" stopColor="#080a0b" stopOpacity=".48"/>
      </linearGradient>
      <linearGradient id={`sleeve-${side}`} x1="0" x2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".16"/>
        <stop offset="1" stopColor="#000" stopOpacity=".12"/>
      </linearGradient>
      <filter id={`shadow-${side}`} x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#181714" floodOpacity=".22"/>
      </filter>
    </defs>
    <>
      <path d="M187 58 127 79 78 96 22 207 109 248 143 184 146 524Q260 550 374 524L377 184 411 248 498 207 442 96 393 79 333 58C320 82 299 96 260 96S200 82 187 58Z"
        fill={`url(#fabric-${side})`} stroke="#fff" strokeOpacity=".24" strokeWidth="2" filter={`url(#shadow-${side})`}/>
      <path d="m127 79-49 17-56 111 87 41 34-64m250-126 49 17 56 111-87 41-34-64"
        fill={`url(#sleeve-${side})`} stroke="#fff" strokeOpacity=".15" strokeWidth="1.5"/>
      <path d="M187 58C200 83 221 96 260 96s60-13 73-38" fill="none" stroke="#fff" strokeOpacity=".48" strokeWidth="3"/>
      <path d="M146 510q114 25 228 0M143 184q-7 34-23 56m257-56q7 34 23 56"
        fill="none" stroke="#fff" strokeOpacity=".19" strokeWidth="1.4"/>
      {side === 'Back'
        ? <path d="M220 111q40 15 80 0" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="2"/>
        : <path d="M226 99q34 22 68 0" fill="none" stroke="#000" strokeOpacity=".16" strokeWidth="2"/>}
      <rect x="163" y="169" width="194" height="218" rx="4" fill="none" stroke="#fff" strokeOpacity=".42" strokeDasharray="5 6"/>
      <text x="260" y="405" fill="#fff" fillOpacity=".78" fontFamily="Arial,sans-serif" fontSize="10" letterSpacing="2" textAnchor="middle">PRINT AREA</text>
    </>
  </svg>
}

export default function Designer() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const product = products.find((item) => item.id === id) || products[0]
  const [side, setSide] = useState<Side>('Front')
  const [colour, setColour] = useState('#242522')
  const [text, setText] = useState('')
  const [textColour, setTextColour] = useState('#e4d3a6')
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState('')
  const frontElement = useRef<HTMLCanvasElement>(null)
  const backElement = useRef<HTMLCanvasElement>(null)
  const frontShirt = useRef<SVGSVGElement>(null)
  const backShirt = useRef<SVGSVGElement>(null)
  const canvases = useRef<Partial<Record<Side, FabricCanvas>>>({})
  const currentSide = useRef<Side>('Front')
  const currentCanvas = () => canvases.current[currentSide.current]

  useEffect(() => {
    let disposed = false
    let front: FabricCanvas | undefined
    let back: FabricCanvas | undefined

    import('fabric').then(({ Canvas }) => {
      if (disposed || !frontElement.current || !backElement.current) return
      front = new Canvas(frontElement.current, {
        width: WIDTH,
        height: HEIGHT,
        preserveObjectStacking: true,
        selection: true,
        uniformScaling: true,
      })
      back = new Canvas(backElement.current, {
        width: WIDTH,
        height: HEIGHT,
        preserveObjectStacking: true,
        selection: true,
        uniformScaling: true,
      })
      canvases.current = { Front: front, Back: back }
      setReady(true)
    }).catch((error: unknown) => {
      console.error('Unable to start the design editor', error)
      setMessage('The design editor could not start. Please reload this page and try again.')
    })

    return () => {
      disposed = true
      front?.dispose()
      back?.dispose()
      canvases.current = {}
    }
  }, [])

  useEffect(() => {
    currentSide.current = side
  }, [side])

  const uploadArtwork = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    if (!PRINTABLE_TYPES.includes(file.type)) {
      setMessage('Choose a PNG, JPG, WebP or SVG image file.')
      return
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setMessage('Artwork must be smaller than 10 MB.')
      return
    }
    const canvas = currentCanvas()
    if (!canvas) {
      setMessage('The editor is still loading. Please try uploading again in a moment.')
      return
    }

    try {
      const source = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Could not read the selected artwork.'))
        reader.onerror = () => reject(new Error('Could not read the selected artwork.'))
        reader.readAsDataURL(file)
      })
      const { FabricImage } = await import('fabric')
      const image = await FabricImage.fromURL(source)
      const maxWidth = 180
      const maxHeight = 180
      const scale = Math.min(maxWidth / (image.width || 1), maxHeight / (image.height || 1), 1)
      image.set({
        left: WIDTH / 2,
        top: 278,
        originX: 'center',
        originY: 'center',
        scaleX: scale,
        scaleY: scale,
        cornerColor: '#c4a86a',
        borderColor: '#c4a86a',
        transparentCorners: false,
      })
      canvas.add(image)
      canvas.setActiveObject(image)
      canvas.requestRenderAll()
      setMessage(`${file.name} added to the ${side.toLowerCase()}. Drag it to position; use the handles to resize or rotate.`)
    } catch (error) {
      console.error('Artwork upload failed', error)
      setMessage('This image could not be loaded. Try a PNG, JPG, WebP or SVG file.')
    }
  }

  const addText = async () => {
    if (!text.trim()) {
      setMessage('Enter some text before adding it to the shirt.')
      return
    }
    const canvas = currentCanvas()
    if (!canvas) return
    const { FabricText } = await import('fabric')
    const artworkText = new FabricText(text.trim(), {
      left: WIDTH / 2,
      top: 278,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Georgia',
      fontSize: 28,
      fill: textColour,
      cornerColor: '#c4a86a',
      borderColor: '#c4a86a',
      transparentCorners: false,
    })
    canvas.add(artworkText)
    canvas.setActiveObject(artworkText)
    canvas.requestRenderAll()
    setMessage('Text added. Drag it to position and use the handles to change its size.')
  }

  const removeSelected = () => {
    const canvas = currentCanvas()
    const selected = canvas?.getActiveObjects() || []
    if (!canvas || selected.length === 0) {
      setMessage('Select an image or text on the shirt first.')
      return
    }
    selected.forEach((object) => canvas.remove(object))
    canvas.discardActiveObject()
    canvas.requestRenderAll()
    setMessage('Selected artwork removed.')
  }

  const rotateSelected = (degrees: number) => {
    const canvas = currentCanvas()
    const selected = canvas?.getActiveObject()
    if (!canvas || !selected) {
      setMessage('Select artwork on the shirt before rotating it.')
      return
    }
    selected.rotate((selected.angle || 0) + degrees)
    canvas.requestRenderAll()
  }

  const resizeSelected = (factor: number) => {
    const canvas = currentCanvas()
    const selected = canvas?.getActiveObject()
    if (!canvas || !selected) {
      setMessage('Select artwork on the shirt before resizing it.')
      return
    }
    selected.scale(Math.max(0.1, Math.min(3, (selected.scaleX || 1) * factor)))
    canvas.requestRenderAll()
  }

  const resetSide = () => {
    const canvas = currentCanvas()
    if (!canvas) return
    canvas.clear()
    canvas.requestRenderAll()
    setMessage(`${side} artwork cleared.`)
  }

  const makePreview = async (view: Side) => {
    const canvas = canvases.current[view]
    const svg = view === 'Front' ? frontShirt.current : backShirt.current
    if (!canvas || !svg) throw new Error(`The ${view.toLowerCase()} preview is not ready.`)

    const markup = new XMLSerializer().serializeToString(svg)
    const svgUrl = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml;charset=utf-8' }))
    try {
      const shirtImage = new Image()
      shirtImage.src = svgUrl
      await shirtImage.decode()
      const output = document.createElement('canvas')
      output.width = WIDTH
      output.height = HEIGHT
      const context = output.getContext('2d')
      if (!context) throw new Error('Could not create the design preview.')
      context.drawImage(shirtImage, 0, 0, WIDTH, HEIGHT)
      const designImage = new Image()
      designImage.src = canvas.toDataURL({ format: 'png', multiplier: 1 })
      await designImage.decode()
      context.drawImage(designImage, 0, 0, WIDTH, HEIGHT)
      return output.toDataURL('image/jpeg', 0.86)
    } finally {
      URL.revokeObjectURL(svgUrl)
    }
  }

  const downloadPreview = async () => {
    try {
      const preview = await makePreview(side)
      const link = document.createElement('a')
      link.href = preview
      link.download = `avalon-tshirt-${side.toLowerCase()}-preview.jpg`
      link.click()
      setMessage(`${side} preview downloaded.`)
    } catch (error) {
      console.error('Preview download failed', error)
      setMessage('Could not create the preview. Please wait for the editor to finish loading and try again.')
    }
  }

  const saveDesign = async () => {
    try {
      const [frontPreview, backPreview] = await Promise.all([makePreview('Front'), makePreview('Back')])
      const design = { productId: product.id, productName: product.name, colour, frontPreview, backPreview, savedAt: new Date().toISOString() }
      localStorage.setItem('avalon-saved-design', JSON.stringify(design))
      setMessage('Front and back previews saved on this device.')
    } catch (error) {
      console.error('Design save failed', error)
      setMessage('Could not save your design. Please try again after the editor finishes loading.')
    }
  }

  const addToBag = () => {
    addItem({ product, quantity: 1, size: product.sizes[0], colour })
    navigate('/cart')
  }

  return <div className="designer-page">
    <div className="designer-head">
      <div><p className="eyebrow dark">Apparel studio</p><h1>Custom T-Shirt Designer</h1></div>
      <div className="view-switch" role="group" aria-label="Shirt view">
        <button className={side === 'Front' ? 'selected' : ''} onClick={() => setSide('Front')}>Front view</button>
        <button className={side === 'Back' ? 'selected' : ''} onClick={() => setSide('Back')}>Back view</button>
      </div>
    </div>

    <div className="shirt-editor">
      <aside className="designer-tools">
        <h3>1. Add your artwork</h3>
        <label className="upload-tool"><ImagePlus/> Choose image file
          <input type="file" accept=".png,.jpg,.jpeg,.webp,.svg,image/png,image/jpeg,image/webp,image/svg+xml" onChange={uploadArtwork}/>
        </label>
        <p className="tool-hint">PNG, JPG, WebP or SVG · max 10 MB</p>

        <h3>2. Add custom text</h3>
        <input className="design-text-input" value={text} onChange={(event) => setText(event.target.value)} placeholder="Type your text" aria-label="Custom text"/>
        <label className="text-colour-label">Text colour <input type="color" value={textColour} onChange={(event) => setTextColour(event.target.value)}/></label>
        <button className="tool-button" onClick={addText}><Plus/> Add text to shirt</button>

        <h3>3. Edit selected artwork</h3>
        <div className="tool-button-row">
          <button className="tool-button" onClick={() => resizeSelected(0.85)}>− Resize</button>
          <button className="tool-button" onClick={() => resizeSelected(1.18)}>+ Resize</button>
        </div>
        <div className="tool-button-row">
          <button className="tool-button" onClick={() => rotateSelected(-15)}><RotateCcw/> Rotate</button>
          <button className="tool-button" onClick={() => rotateSelected(15)}><RotateCw/> Rotate</button>
        </div>
        <button className="tool-button" onClick={removeSelected}><Trash2/> Delete selected</button>
        <button className="tool-button" onClick={resetSide}>Clear {side.toLowerCase()}</button>

        <h3>4. Shirt colour</h3>
        <div className="designer-colours">{[
          ['#242522','Charcoal'],['#eee9df','Ivory'],['#17191b','Black'],['#898c77','Sage'],['#772f37','Burgundy'],['#23344e','Navy'],
        ].map(([value, name]) => <button key={value} className={colour === value ? 'selected' : ''} style={{ background: value }} onClick={() => setColour(value)} aria-label={`Choose ${name} shirt`} title={name}/>)}</div>
        <p className="tool-hint">Select an image on the shirt to drag, resize or rotate it.</p>
      </aside>

      <section className="shirt-preview-panel" aria-label="T-shirt design preview">
        <div className="shirt-preview-topline"><span>{side} of shirt</span><span>{ready ? 'Editor ready' : 'Loading editor…'}</span></div>
        <div className="shirt-workspace">
          <div className={`shirt-view ${side === 'Front' ? 'is-visible' : ''}`}>
            <ShirtMockup colour={colour} side="Front" svgRef={frontShirt}/>
            <canvas ref={frontElement} aria-label="Edit front shirt design"/>
          </div>
          <div className={`shirt-view ${side === 'Back' ? 'is-visible' : ''}`}>
            <ShirtMockup colour={colour} side="Back" svgRef={backShirt}/>
            <canvas ref={backElement} aria-label="Edit back shirt design"/>
          </div>
        </div>
        <p className="preview-help">Your uploaded design starts in the centre print area. Click, drag and use the corner handles to position and scale it.</p>
        {message && <p className="editor-message" role="status">{message}</p>}
      </section>

      <aside className="designer-summary">
        <h3>Your custom shirt</h3>
        <p>{product.name}</p>
        <dl><div><dt>View</dt><dd>{side}</dd></div><div><dt>Colour</dt><dd>{colour}</dd></div><div><dt>Print method</dt><dd>Artwork preview</dd></div></dl>
        <button className="btn dark wide" onClick={saveDesign} disabled={!ready}><Save/> Save both sides</button>
        <button className="btn gold wide" onClick={downloadPreview} disabled={!ready}><Download/> Download {side} preview</button>
        <button className="btn outline wide" onClick={addToBag}>Add &amp; review</button>
        <p className="help-design">Need help with your design? <a href="/contact">Request manual approval</a></p>
      </aside>
    </div>
  </div>
}

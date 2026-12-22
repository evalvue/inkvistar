import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { Canvas as FabricCanvas } from 'fabric'
import { Download, ImagePlus, Plus, RotateCcw, RotateCw, Save, Trash2 } from 'lucide-react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import './CardDesigner.css'

type CardFace = 'Front' | 'Back'
type CardFinish = { name: string; colour: string }

const WIDTH = 520
const HEIGHT = 360
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024
const PRINTABLE_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']
const finishes: CardFinish[] = [
  { name: 'Navy', colour: '#102344' },
  { name: 'Matte black', colour: '#202124' },
  { name: 'Brushed silver', colour: '#9da2a8' },
  { name: 'Gold', colour: '#a47a32' },
]

function CardMockup({ finish, face, svgRef }: {
  finish: CardFinish
  face: CardFace
  svgRef: React.RefObject<SVGSVGElement | null>
}) {
  const textColour = finish.name === 'Brushed silver' ? '#18243a' : '#fff'

  return <svg ref={svgRef} className="card-artboard" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`${face} side of metal card preview`} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id={`card-finish-${face}`} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor={finish.colour}/>
        <stop offset=".5" stopColor={finish.colour}/>
        <stop offset="1" stopColor="#080d16"/>
      </linearGradient>
      <filter id={`card-shadow-${face}`} x="-20%" y="-30%" width="140%" height="170%">
        <feDropShadow dx="0" dy="14" stdDeviation="13" floodColor="#161b25" floodOpacity=".24"/>
      </filter>
    </defs>
    <rect x="30" y="34" width="460" height="292" rx="22" fill={`url(#card-finish-${face})`} stroke="#fff" strokeOpacity=".36" strokeWidth="2" filter={`url(#card-shadow-${face})`}/>
    {face === 'Front' ? <>
      <rect x="68" y="91" width="52" height="41" rx="7" fill="#d4c38d" fillOpacity=".9" stroke="#fff" strokeOpacity=".5"/>
      <path d="M78 103h32M78 111h32M78 119h32M86 96v31M102 96v31" stroke="#766847" strokeOpacity=".72" strokeWidth="1.5"/>
      <text x="68" y="183" fill={textColour} fillOpacity=".9" fontFamily="Arial,sans-serif" fontSize="18" fontWeight="700" letterSpacing="3">INKVISTAR</text>
      <text x="68" y="217" fill={textColour} fillOpacity=".78" fontFamily="Arial,sans-serif" fontSize="11" letterSpacing="2">CUSTOM METAL CARD</text>
      <text x="68" y="281" fill={textColour} fillOpacity=".82" fontFamily="Arial,sans-serif" fontSize="17" letterSpacing="3">••••  ••••  ••••  2049</text>
      <text x="424" y="281" textAnchor="end" fill={textColour} fillOpacity=".76" fontFamily="Arial,sans-serif" fontSize="10" letterSpacing="2">VALID THRU</text>
    </> : <>
      <text x="68" y="91" fill={textColour} fillOpacity=".92" fontFamily="Arial,sans-serif" fontSize="15" fontWeight="700" letterSpacing="3">CARD DETAILS</text>
      <path d="M68 113h384" stroke={textColour} strokeOpacity=".42"/>
      <text x="68" y="154" fill={textColour} fillOpacity=".76" fontFamily="Arial,sans-serif" fontSize="12" letterSpacing="1.5">NAME / TITLE / BUSINESS</text>
      <path d="M68 171h286M68 211h250M68 251h220" stroke={textColour} strokeOpacity=".45" strokeWidth="2"/>
      <rect x="390" y="192" width="54" height="54" rx="3" fill="none" stroke={textColour} strokeOpacity=".8" strokeWidth="2"/>
      <path d="M400 202h12v12h-12zm22 0h12v12h-12zm-22 22h12v12h-12zm22 0h4m8 0v12h-12m-22 0h5" fill="none" stroke={textColour} strokeOpacity=".85" strokeWidth="3"/>
      <text x="68" y="291" fill={textColour} fillOpacity=".7" fontFamily="Arial,sans-serif" fontSize="10" letterSpacing="2">NFC / QR READY</text>
    </>}
  </svg>
}

export default function CardDesigner() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const product = products.find((item) => item.id === id && item.category === 'Metal Cards')
    || products.find((item) => item.category === 'Metal Cards')
    || products[0]
  const initialFinish = finishes.find((option) =>
    option.name.toLowerCase() === product.colours[0]?.toLowerCase()
      || (option.name === 'Matte black' && product.colours[0]?.toLowerCase() === 'black'),
  ) || finishes[0]
  const [face, setFace] = useState<CardFace>('Front')
  const [finish, setFinish] = useState(initialFinish)
  const [text, setText] = useState('')
  const [textColour, setTextColour] = useState('#ffffff')
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState('')
  const frontElement = useRef<HTMLCanvasElement>(null)
  const backElement = useRef<HTMLCanvasElement>(null)
  const frontCard = useRef<SVGSVGElement>(null)
  const backCard = useRef<SVGSVGElement>(null)
  const canvases = useRef<Partial<Record<CardFace, FabricCanvas>>>({})
  const currentFace = useRef<CardFace>('Front')
  const currentCanvas = () => canvases.current[currentFace.current]

  useEffect(() => {
    let disposed = false
    let front: FabricCanvas | undefined
    let back: FabricCanvas | undefined

    import('fabric').then(({ Canvas }) => {
      if (disposed || !frontElement.current || !backElement.current) return
      const options = { width: WIDTH, height: HEIGHT, preserveObjectStacking: true, selection: true, uniformScaling: true }
      front = new Canvas(frontElement.current, options)
      back = new Canvas(backElement.current, options)
      canvases.current = { Front: front, Back: back }
      setReady(true)
    }).catch((error: unknown) => {
      console.error('Unable to start the card design editor', error)
      setMessage('The card design editor could not start. Please reload this page and try again.')
    })

    return () => {
      disposed = true
      front?.dispose()
      back?.dispose()
      canvases.current = {}
    }
  }, [])

  useEffect(() => {
    currentFace.current = face
  }, [face])

  const uploadArtwork = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    if (!PRINTABLE_TYPES.includes(file.type)) {
      setMessage('Choose a PNG, JPG, WebP or SVG image file.')
      return
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setMessage('Card artwork must be smaller than 10 MB.')
      return
    }
    const canvas = currentCanvas()
    if (!canvas) {
      setMessage('The card editor is still loading. Please try again in a moment.')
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
      const scale = Math.min(190 / (image.width || 1), 145 / (image.height || 1), 1)
      image.set({
        left: WIDTH / 2,
        top: HEIGHT / 2,
        originX: 'center',
        originY: 'center',
        scaleX: scale,
        scaleY: scale,
        cornerColor: '#f28a20',
        borderColor: '#f28a20',
        transparentCorners: false,
      })
      canvas.add(image)
      canvas.setActiveObject(image)
      canvas.requestRenderAll()
      setMessage(`${file.name} added to the ${face.toLowerCase()} of your card.`)
    } catch (error) {
      console.error('Card artwork upload failed', error)
      setMessage('This image could not be loaded. Try a PNG, JPG, WebP or SVG file.')
    }
  }

  const addText = async () => {
    if (!text.trim()) {
      setMessage('Enter card text before adding it to the design.')
      return
    }
    const canvas = currentCanvas()
    if (!canvas) return
    const { FabricText } = await import('fabric')
    const cardText = new FabricText(text.trim(), {
      left: WIDTH / 2,
      top: HEIGHT / 2,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Arial',
      fontSize: 22,
      fill: textColour,
      cornerColor: '#f28a20',
      borderColor: '#f28a20',
      transparentCorners: false,
    })
    canvas.add(cardText)
    canvas.setActiveObject(cardText)
    canvas.requestRenderAll()
    setMessage('Card text added. Drag it to position it on the card.')
  }

  const removeSelected = () => {
    const canvas = currentCanvas()
    const selected = canvas?.getActiveObjects() || []
    if (!canvas || selected.length === 0) {
      setMessage('Select card artwork or text first.')
      return
    }
    selected.forEach((object) => canvas.remove(object))
    canvas.discardActiveObject()
    canvas.requestRenderAll()
    setMessage('Selected card design element removed.')
  }

  const rotateSelected = (degrees: number) => {
    const canvas = currentCanvas()
    const selected = canvas?.getActiveObject()
    if (!canvas || !selected) {
      setMessage('Select card artwork before rotating it.')
      return
    }
    selected.rotate((selected.angle || 0) + degrees)
    canvas.requestRenderAll()
  }

  const resizeSelected = (factor: number) => {
    const canvas = currentCanvas()
    const selected = canvas?.getActiveObject()
    if (!canvas || !selected) {
      setMessage('Select card artwork before resizing it.')
      return
    }
    selected.scale(Math.max(0.1, Math.min(3, (selected.scaleX || 1) * factor)))
    canvas.requestRenderAll()
  }

  const clearFace = () => {
    const canvas = currentCanvas()
    if (!canvas) return
    canvas.clear()
    canvas.requestRenderAll()
    setMessage(`${face} card design cleared.`)
  }

  const makePreview = async (selectedFace: CardFace) => {
    const canvas = canvases.current[selectedFace]
    const svg = selectedFace === 'Front' ? frontCard.current : backCard.current
    if (!canvas || !svg) throw new Error(`The ${selectedFace.toLowerCase()} card preview is not ready.`)

    const markup = new XMLSerializer().serializeToString(svg)
    const svgUrl = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml;charset=utf-8' }))
    try {
      const cardImage = new Image()
      cardImage.src = svgUrl
      await cardImage.decode()
      const output = document.createElement('canvas')
      output.width = WIDTH
      output.height = HEIGHT
      const context = output.getContext('2d')
      if (!context) throw new Error('Could not create the card preview.')
      context.drawImage(cardImage, 0, 0, WIDTH, HEIGHT)
      const designImage = new Image()
      designImage.src = canvas.toDataURL({ format: 'png', multiplier: 1 })
      await designImage.decode()
      context.drawImage(designImage, 0, 0, WIDTH, HEIGHT)
      return output.toDataURL('image/jpeg', 0.9)
    } finally {
      URL.revokeObjectURL(svgUrl)
    }
  }

  const downloadPreview = async () => {
    try {
      const preview = await makePreview(face)
      const link = document.createElement('a')
      link.href = preview
      link.download = `inkvistar-metal-card-${face.toLowerCase()}-preview.jpg`
      link.click()
      setMessage(`${face} card preview downloaded.`)
    } catch (error) {
      console.error('Card preview download failed', error)
      setMessage('Could not create the card preview. Please wait for the editor to load and try again.')
    }
  }

  const saveDesign = async () => {
    try {
      const [frontPreview, backPreview] = await Promise.all([makePreview('Front'), makePreview('Back')])
      localStorage.setItem('inkvistar-saved-card-design', JSON.stringify({
        productId: product.id,
        productName: product.name,
        finish: finish.name,
        frontPreview,
        backPreview,
        savedAt: new Date().toISOString(),
      }))
      setMessage('Front and back card previews saved on this device.')
    } catch (error) {
      console.error('Card design save failed', error)
      setMessage('Could not save your card design. Please try again after the editor finishes loading.')
    }
  }

  const addToBag = () => {
    addItem({ product, quantity: 1, size: product.sizes[0] || 'Standard', colour: finish.name })
    navigate('/cart')
  }

  return <div className="card-designer-page">
    <div className="card-designer-head">
      <div><p className="eyebrow dark">Metal card studio</p><h1>Custom Metal Card Designer</h1></div>
      <div className="card-face-switch" role="group" aria-label="Card face">
        <button className={face === 'Front' ? 'selected' : ''} onClick={() => setFace('Front')}>Front face</button>
        <button className={face === 'Back' ? 'selected' : ''} onClick={() => setFace('Back')}>Back face</button>
      </div>
    </div>

    <div className="card-editor">
      <aside className="card-tools">
        <h3>1. Add card artwork</h3>
        <label className="card-upload-tool"><ImagePlus/> Upload card artwork
          <input type="file" accept=".png,.jpg,.jpeg,.webp,.svg,image/png,image/jpeg,image/webp,image/svg+xml" onChange={uploadArtwork}/>
        </label>
        <p className="card-tool-hint">PNG, JPG, WebP or SVG · max 10 MB</p>

        <h3>2. Add card text</h3>
        <input className="card-text-input" value={text} onChange={(event) => setText(event.target.value)} placeholder="Name, title, website or message" aria-label="Card text"/>
        <label className="card-text-colour">Text colour <input type="color" value={textColour} onChange={(event) => setTextColour(event.target.value)}/></label>
        <button className="card-tool-button" onClick={addText}><Plus/> Add text to card</button>

        <h3>3. Edit selected design</h3>
        <div className="card-tool-row">
          <button className="card-tool-button" onClick={() => resizeSelected(0.85)}>− Resize</button>
          <button className="card-tool-button" onClick={() => resizeSelected(1.18)}>+ Resize</button>
        </div>
        <div className="card-tool-row">
          <button className="card-tool-button" onClick={() => rotateSelected(-15)}><RotateCcw/> Rotate</button>
          <button className="card-tool-button" onClick={() => rotateSelected(15)}><RotateCw/> Rotate</button>
        </div>
        <button className="card-tool-button" onClick={removeSelected}><Trash2/> Delete selected</button>
        <button className="card-tool-button" onClick={clearFace}>Clear {face.toLowerCase()} design</button>

        <h3>4. Choose metal finish</h3>
        <div className="card-finishes">{finishes.map((option) => <button
          key={option.name}
          className={finish.name === option.name ? 'selected' : ''}
          style={{ background: option.colour }}
          onClick={() => setFinish(option)}
          aria-label={`Choose ${option.name} card finish`}
          title={option.name}
        />)}</div>
        <p className="card-tool-hint">Your artwork and text apply to this card face only.</p>
      </aside>

      <section className="card-preview-panel" aria-label="Metal card design preview">
        <div className="card-preview-topline"><span>{face} of card</span><span>{ready ? 'Editor ready' : 'Loading editor…'}</span></div>
        <div className="card-stage">
          <div className={`card-face-view ${face === 'Front' ? 'is-visible' : ''}`}>
            <CardMockup finish={finish} face="Front" svgRef={frontCard}/>
            <canvas ref={frontElement} aria-label="Edit front card design"/>
          </div>
          <div className={`card-face-view ${face === 'Back' ? 'is-visible' : ''}`}>
            <CardMockup finish={finish} face="Back" svgRef={backCard}/>
            <canvas ref={backElement} aria-label="Edit back card design"/>
          </div>
        </div>
        <p className="card-preview-help">Upload artwork or add card details, then drag and resize them on the metal card.</p>
        {message && <p className="card-editor-message" role="status">{message}</p>}
      </section>

      <aside className="card-summary">
        <h3>Your custom metal card</h3>
        <p>{product.name}</p>
        <dl>
          <div><dt>Card face</dt><dd>{face}</dd></div>
          <div><dt>Finish</dt><dd>{finish.name}</dd></div>
          <div><dt>Material</dt><dd>{product.material}</dd></div>
          <div><dt>Price</dt><dd>£{product.price.toFixed(2)}</dd></div>
        </dl>
        <button className="btn dark wide" onClick={saveDesign} disabled={!ready}><Save/> Save both card faces</button>
        <button className="btn gold wide" onClick={downloadPreview} disabled={!ready}><Download/> Download {face.toLowerCase()} preview</button>
        <button className="btn outline wide" onClick={addToBag}>Add card to bag</button>
        <p className="card-help">Need a bulk or NFC quote? <a href="/bulk">Contact our team</a></p>
      </aside>
    </div>
  </div>
}

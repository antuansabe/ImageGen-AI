import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Landscape,{colors} from './Landscape'
import './studio.css'

const formats={'1024x1024':'Cuadrado','1792x1024':'Horizontal','1024x1792':'Vertical'}
const directions={Cobre:'atardecer en cobre y púrpura',Jade:'amanecer en verdes y turquesas',Noche:'cielo nocturno índigo'}
export const live=import.meta.env.VITE_ENABLE_LIVE==='true' && /^https:\/\//.test(import.meta.env.VITE_API_URL||'')
export default function LandingPage(){
  const [palette,setPalette]=useState('Cobre')
  const [format,setFormat]=useState('1024x1024')
  const [variant,setVariant]=useState(1)
  const [subject,setSubject]=useState('Un lago entre montañas y bosques de pinos')
  const canvas=useRef(null)
  const prompt=subject.trim() ? subject.trim()+', '+directions[palette]+'. Ilustración de viaje en serigrafía, textura granulada, planos de color y luz reflejada en el agua.' : ''
  const {pathname}=useLocation()
  function save(){
    canvas.current.toBlob(blob=>{
      if(!blob)return
      const url=URL.createObjectURL(blob),link=document.createElement('a')
      link.href=url;link.download='imagegen-'+palette+'-'+variant+'.png';link.click()
      setTimeout(()=>URL.revokeObjectURL(url),30000)
    },'image/png')
  }
  return <main className="artwork">
    <div className="art-grid">
      <section className="art-controls">
        <h1>Diseña tu <em>paisaje.</em></h1>
        <p>Crea una ilustración en tu navegador y descárgala en alta resolución.</p>
        <h2>Paleta de color</h2>
        <div className="choices">{Object.entries(colors).map(([name,c])=><button key={name} aria-pressed={name===palette} onClick={()=>setPalette(name)}><i style={{background:'linear-gradient(120deg,'+c.slice(0,3).join(',')+')'}}/>{name}</button>)}</div>
        <h2>Formato</h2>
        <div className="choices">{Object.entries(formats).map(([size,label])=><button key={size} aria-pressed={size===format} onClick={()=>setFormat(size)}><span style={{aspectRatio:size.replace('x','/')}}/>{label}</button>)}</div>
        <button className="generate" onClick={()=>setVariant(v=>v+1)}>Crear otra composición <span aria-hidden="true">↻</span></button>
      </section>
      <section className="art-preview">
        <div className="art-mat"><Landscape palette={palette} variant={variant} canvas={canvas} format={format}/></div>
        <div className="art-caption"><div aria-live="polite"><b>{palette} · {String(variant).padStart(2,'0')}</b><small>{format.replace('x',' × ')} px</small></div><button onClick={save}>Descargar PNG ↓</button></div>
      </section>
    </div>
    <details id="description" open={pathname==='/app'||undefined}>
      <summary>Preparar una descripción para IA</summary>
      <p>El texto se guarda por separado del paisaje. {live?'Envíalo al generador para crear una imagen nueva.':'La generación por IA está en pausa.'}</p>
      <label htmlFor="subject">Tema de la imagen</label>
      <textarea id="subject" rows="2" value={subject} maxLength={1200} onChange={e=>setSubject(e.target.value)}/>
      {prompt && <><p>{prompt}</p><a download="escena.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(prompt+'\n'+format)}>Guardar texto</a> {live&&<Link to="/app" state={{prompt,size:format}}>Abrir en el generador →</Link>}</>}
    </details>
  </main>
}

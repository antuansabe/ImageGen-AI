import { useState } from 'react'
import { Link } from 'react-router-dom'
import './studio.css'

const directions = {
  'Fotografía': 'Fotografía editorial, luz natural lateral, textura nítida y profundidad de campo suave',
  'Ilustración': 'Ilustración en papel recortado, capas de color y sombras suaves',
  'Cartel': 'Cartel de serigrafía, formas geométricas, alto contraste y espacio para un título'
}
export default function LandingPage(){
  const [subject,setSubject]=useState('Un observatorio en el desierto al amanecer')
  const [style,setStyle]=useState('Ilustración')
  const [format,setFormat]=useState('1024x1024')
  const final=subject.trim() ? subject.trim()+'. '+directions[style]+'.' : ''
  return <main className="artwork">
    <div className="art-grid">
      <section id="features">
        <h1>Diseña la escena</h1>
        <p>Combina un tema, una técnica y un encuadre. Guarda la descripción o ábrela en el generador.</p>
        <label htmlFor="subject">¿Qué quieres ver?</label>
        <textarea id="subject" value={subject} rows="3" maxLength={1200} onChange={e=>setSubject(e.target.value)}/>
        <div className="art-modes">{Object.keys(directions).map(x=><button key={x} aria-pressed={style===x} onClick={()=>setStyle(x)}>{x}</button>)}</div>
        <label htmlFor="format">Encuadre</label>
        <select id="format" value={format} onChange={e=>setFormat(e.target.value)}>
          <option value="1024x1024">Cuadrado</option>
          <option value="1792x1024">Horizontal</option>
          <option value="1024x1792">Vertical</option>
        </select>
      </section>
      <section id="how-it-works">
        <div className="art-mat" aria-hidden="true">
          <div className="frame" style={{aspectRatio:format.replace('x','/'),width:format==='1024x1792'?'30%':format==='1024x1024'?'54%':'90%'}}>
            <div className="sun"/><div className="ridge"/><div className="hill"/>
          </div>
        </div>
        <small>Referencia de encuadre · {format.replace('x',' × ')} px</small>
        <p aria-live="polite">{final||'Escribe un tema para preparar la descripción.'}</p>
        {final && <div className="art-modes">
          <Link to="/app" state={{prompt:final,size:format}}>Usar en el generador</Link>
          <a download="escena.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(final+'\n'+format)}>Guardar texto</a>
        </div>}
      </section>
    </div>
  </main>
}

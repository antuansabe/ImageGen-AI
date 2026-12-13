import { Link,useLocation } from 'react-router-dom'
import { live } from './LandingPage'
export default function Navbar(){
  const {pathname}=useLocation()
  return <header className="art-head">
    <Link to="/" className="mark"><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill="#292437"/><circle cx="21" cy="12" r="5" fill="#ffb476"/><path d="M4 25l9-12 7 8 4-4 6 8" fill="#f9ede0"/></svg>ImageGen.AI</Link>
    {pathname==='/app'?<Link to="/">Volver al estudio</Link>:live?<Link to="/app">Generador IA ↗</Link>:<a href="#description" onClick={()=>{document.querySelector('#description').open=true}}>Texto para IA ↘</a>}
  </header>
}

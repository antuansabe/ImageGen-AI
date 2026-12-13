import { useEffect, useRef } from 'react'

export const colors={
  'Cobre':['#412b68','#ef7467','#ffd999','#fff2b6','#c05458','#833e61','#432d54','#231e39'],
  'Jade':['#0c4c62','#53b1a4','#fff5bf','#fff7d3','#6db9aa','#388987','#185965','#0d3045'],
  'Noche':['#151438','#404789','#c082ae','#ffe9cc','#79659e','#4b4680','#2c2b59','#12162e']
}
export default function Landscape({palette,format,variant,canvas}){
  const ref=useRef(null)
  const [w,h]=format.split('x').map(Number)
  useEffect(()=>{
    const ctx=ref.current.getContext('2d'),c=colors[palette],s=Math.min(w,h)
    let seed=variant+42
    function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
    function gradient(y,end,shades){
      const g=ctx.createLinearGradient(0,y,0,end)
      shades.forEach((color,i)=>g.addColorStop(i/(shades.length-1),color))
      return g
    }
    function disk(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
    function path(coords,color){ctx.fillStyle=color;ctx.beginPath();coords.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fill()}
    ctx.fillStyle=gradient(0,h*.65,c.slice(0,3));ctx.fillRect(0,0,w,h)
    for(let i=0;i<120;i++)disk(random()*w,random()*h*.35,random()*s*.0018,'#ffffffaa')
    const sun=w*(.33+random()*.37),y=h*.335
    disk(sun,y,s*.155,c[3]+'24');disk(sun,y,s*.13,c[3])
    for(let i=0;i<22;i++){
      const x=random()*w,level=h*(.23+random()*.22)
      path([[x,level],[x+s*.16,level],[x+s*.09,level-s*.006]],'#fff2d944')
    }
    for(let j=0;j<3;j++){
      const coords=[[0,h]]
      const tilt=(j%2===0?1:-1)
      for(let i=0;i<=80;i++){
        const x=i/80, rise=Math.sin(9*x+variant+j*2)*.048+Math.cos(x*19-j)*.015
        coords.push([x*w,h*(.445+j*.067+rise+tilt*(x-.5)*.12+random()*.013)])
      }
      path([...coords,[w,h]],c[j+4])
    }
    const lake=h*.635
    ctx.fillStyle=gradient(lake,h,[c[2],c[5],c[6]]);ctx.fillRect(0,lake,w,h)
    for(let i=0;i<420;i++){
      const x=random()*w,yy=lake+random()*h*.36
      ctx.fillStyle=Math.abs(x-sun)<random()*s*.17?c[3]+'da':c[6]+'55'
      ctx.fillRect(x,yy,random()*s*.09,random()*s*.003)
    }
    for(let j=0;j<2;j++){
      const side=j===0?1:-1,base=j===0?0:w
      const edge=x=>h*(.59+j*.13+x*.38+.018*Math.sin(10*x+variant))
      const bank=[[base,h]]
      for(let i=0;i<140;i++){
        const x=i/140*(j===0?.52:.74),xx=base+side*x*w,yy=edge(x)
        bank.push([xx,yy])
        const size=s*(.16+random()*.21)*Math.pow(1-x,4)
        for(let t=0;t<4;t++){
          const top=yy-size*(1-t*.19),d=size*(.08+t*.025)
          path([[xx,top],[xx-d,top+size*.46],[xx+d,top+size*.46]],c[6+j])
        }
      }
      path([...bank,[bank[bank.length-1][0],h]],c[6+j])
    }
    const pixels=ctx.getImageData(0,0,w,h)
    for(let i=0;i<pixels.data.length;i+=4){
      const noise=(random()-.5)*15
      for(let k=0;k<3;k++) pixels.data[i+k]+=noise
    }
    ctx.putImageData(pixels,0,0)
    canvas.current=ref.current
  },[palette,w,h,variant,canvas])
  return <canvas ref={ref} width={w} height={h} aria-label={'Paisaje de montaña y lago en tonos '+palette}/>
}

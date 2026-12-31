import { ArrowDown } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'

export default function ScrollCue({sectionId,href,label='Scroll to discover'}:{sectionId:string;href:string;label?:string}) {
  const reduced=useReducedMotion()
  return <a className="scroll-cue" href={href} onClick={event=>{
    const section=document.getElementById(sectionId)
    if(!section)return
    const remaining=section.scrollHeight-section.clientHeight-section.scrollTop
    if(remaining>3){
      event.preventDefault()
      section.scrollBy({top:Math.min(section.clientHeight*.7,remaining),behavior:reduced?'auto':'smooth'})
    }
  }}><span>{label}</span><span className="scroll-cue-arrow"><ArrowDown size={14}/></span></a>
}

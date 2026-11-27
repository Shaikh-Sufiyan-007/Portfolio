import React from 'react'
import Card from '../Card/Card'
import "./Project.css"
import va from "../../assets/va.png"
import fw from "../../assets/fw.png"
import cb from "../../assets/cb.png"
import tti from "../../assets/tti.png"
import br from "../../assets/br.png"
import ise from "../../assets/ise.png"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger);

const Project = () => {
  useGSAP(() => {
    gsap.from("#expr" , {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "#expr",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "end 30%"
      }
    })

    gsap.from(".slider" , {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".slider",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "end 30%"
      }
    })
  })
  return (
    <div id="projects">
        <h1 id='expr'>2+ YEARS OF EXPERIENCED IN PROJECTS</h1>
        <div className="slider">
            <Card title="VIRTUAL ASSISTANT" image={va}/>
            <Card title="AI POWERED FITNESS WEBSITES" image={fw}/>
            <Card title="AI CHATBOT" image={cb}/>
            <Card title="AI TEXT TO IMAGE" image={tti}/>
            <Card title="AI BACKGROUND REMOVER" image={br}/>
            <Card title="IMAGE SEARCH ENGINE" image={ise}/>
        </div>
    </div>
  )
}

export default Project
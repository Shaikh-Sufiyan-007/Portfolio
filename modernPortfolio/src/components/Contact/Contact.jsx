import React from 'react'
import "./Contact.css"
import co from "../../assets/contact.png"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  useGSAP(() => {
    gsap.from(".leftContact img" , {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".leftContact img",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "end 30%"
      }
    })

    gsap.from(".rightContact" , {
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".leftContact img",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "end 30%"
      }
    })
  })
  return (
    <div id="contact">
        <div className="leftContact">
            <img src={co} alt="" />
        </div>

        <div className="rightContact">
          <form action="#">
            <input type="text" placeholder='Name' name='Username'/>
            <input type="email" name='Email' placeholder='Email'/>
            <textarea name="message" id="textarea" placeholder='message me'></textarea>
            <input type="submit" id='btn' value="submit"/>
          </form>
        </div>
    </div>
  )
}

export default Contact
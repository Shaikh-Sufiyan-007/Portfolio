import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import mern from "../../assets/mern.png"
import java from "../../assets/java.png"
import dsa from "../../assets/dsa.png"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    gsap.from(".circle" , {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".circle",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "end 30%"
      }
    })

    gsap.from(".line" , {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".line",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "end 50%"
      }
    })

    gsap.from(".aboutDetails h1" , {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutDetails h1",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "end 50%"
      }
    })

    gsap.from(".aboutDetails ul" , {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutDetails ul",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "end 50%"
      }
    })

    gsap.from(".rightAbout" , {
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".rightAbout",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "end 30%"
      }
    })
  })
  return (
    <div id="about">
      <div className="leftAbout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>

      <div className="aboutDetails">
        <div className="personalInfo">
          <h1>Personal Info</h1>
          <ul>
            <li>
              <span>NAME</span> : SHAIKH SUFIYAN ALI
            </li>
            <li>
              <span>AGE</span> : 19 YEARS
            </li>
            <li>
              <span>GENDER</span> : MALE
            </li>
            <li>
              <span>LANGUAGE KNOWN</span> : HINDI, ENGLISH, FRENCH
            </li>
          </ul>
        </div>
        <div className="EDUCATION">
          <h1>Education</h1>
          <ul>
            <li>
              <span>DEGREE</span> : BCA
            </li>
            <li>
              <span>BRANCH</span> : COMPUTER APPLICATION
            </li>
            <li>
              <span>CGPA</span> : 9.09
            </li>
          </ul>
        </div>
        <div className="skills">
          <h1>Skills</h1>
          <ul>
            <li>
              MERN STACK DEVELOPER
            </li>
            <li>
              DSA
            </li>
            <li>
              JAVA
            </li>
          </ul>
        </div>
      </div>
      </div>

      <div className="rightAbout">
        <Card title="MERN STACK WEB DEVELOPER" image={mern}/>
        <Card title="JAVA" image={java} />
        <Card title="DSA" image={dsa}/>
      </div>
    </div>
  )
}

export default About
import { useEffect, useRef } from 'react'
import Aurora from './Aurora'
import './Hero.css'

export default function Hero() {
  const heroTopRef = useRef(null)
  const cursorRef = useRef(null)

  useEffect(() => {
    const container = heroTopRef.current
    if (!container) return

    const lines = container.querySelectorAll('.hero__big-name-line')
    const allLetters = []

    lines.forEach((line) => {
      const text = line.textContent
      line.innerHTML = ''
      text.split('').forEach((char) => {
        const span = document.createElement('span')
        span.className = 'hero__letter'
        span.textContent = char === ' ' ? '\u00A0' : char
        span.style.display = 'inline-block'
        span.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
        line.appendChild(span)
        allLetters.push(span)
      })
    })

    let rafId = null
    const onMouseMove = (e) => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        const cx = e.clientX
        const cy = e.clientY
        allLetters.forEach((el) => {
          const rect = el.getBoundingClientRect()
          const elX = rect.left + rect.width / 2
          const elY = rect.top + rect.height / 2
          const dx = elX - cx
          const dy = elY - cy
          const dist = Math.sqrt(dx * dx + dy * dy)
          const maxDist = 400
          if (dist < maxDist) {
            const force = (1 - dist / maxDist) * 120
            const angle = Math.atan2(dy, dx)
            const tx = Math.cos(angle) * force
            const ty = Math.sin(angle) * force
            el.style.transform = 'translate(' + tx + 'px, ' + ty + 'px)'
          } else {
            el.style.transform = 'translate(0, 0)'
          }
        })
      })
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <section id="hero" className="hero">
      <div className="hero__bg">
        <Aurora
          colorStops={["#8a0000","#cc2222","#440000"]}
          blend={0.4}
          amplitude={1.2}
          speed={0.6}
        />
      </div>
      <div className="hero__overlay" />


      <div className="hero__inner section-container">
        <div className="hero__top" ref={heroTopRef}>
          <h1 className="hero__big-name">
            <span className="hero__big-name-line">Kong</span>
            <span className="hero__big-name-line">Fansha</span>
          </h1>
        </div>

        <div className="hero__right-col">
          <div className="hero__right-block">
            <span className="hero__right-label">NAME</span>
            <span className="hero__right-value">孔繁莎</span>
          </div>
          <div className="hero__right-block">
            <span className="hero__right-label">UNIVERSITY</span>
            <span className="hero__right-value">西华师范大学</span>
          </div>
          <div className="hero__right-block">
            <span className="hero__right-label">MAJOR</span>
            <span className="hero__right-value">电子信息科学与技术</span>
          </div>
          <div className="hero__right-block">
            <span className="hero__right-label">STATUS</span>
            <span className="hero__right-value hero__right-value--accent">寻找实习中</span>
          </div>
          <div className="hero__right-actions">
            <a href="#projects" className="hero__btn">作品集</a>
            <a href="#contact" className="hero__btn hero__btn--outline">联系我</a>
          </div>
        </div>
      </div>

      <div className="hero__bottom">
        <div className="section-container hero__bottom-inner">
          <a href="mailto:kongfansha@126.com" className="hero__bottom-link">kongfansha@126.com</a>
          <span className="hero__bottom-divider">/</span>
          <a href="tel:13618045473" className="hero__bottom-link">13618045473</a>
          <span className="hero__bottom-divider">/</span>
          <span className="hero__bottom-static">四川</span>
        </div>
      </div>
    </section>
  )
}

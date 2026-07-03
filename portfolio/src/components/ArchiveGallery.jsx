import { useEffect, useRef, useCallback, useState } from 'react'
import './ArchiveGallery.css'

const VIDEOS = {
  left: 'https://d8j0ntlcm91z4.cloudfront.net/user_39ca84eAE1ODL9hbR5VhoEj8tBf/hf_20260625_154433_532a85d3-dabf-4265-b8bd-19ac6af31842.mp4',
  right: 'https://d8j0ntlcm91z4.cloudfront.net/user_39ca84eAE1ODL9hbR5VhoEj8tBf/hf_20260625_154401_a664f076-b971-4557-8728-40ef9ea4c49b.mp4',
}

const GALLERY_IMAGES = [
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_104530_521b2f85-c0f3-4d0e-9704-b578315b4cb9.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103711_76ccdb8b-5043-4f47-9c54-4379713393ea.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103728_394f6a1b-85e2-4386-a4f6-408472a0a5b7.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103739_86743e0e-16a7-4bee-bf38-dd67985344dc.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103748_b2215dc8-a3a7-470d-b19a-5b87fa7d0c37.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103758_e919ce72-5c9d-4b87-9be6-d7647b34825c.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103808_013583d0-3386-4547-9832-37c7d8edb3ac.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103937_a0c49d0a-33eb-4ead-aea6-c1baf241acbc.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_103956_d18ed8fd-7b6f-4b86-91f9-20010fe38670.png&w=1920&q=85',
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260629_104034_ba5a9963-87ff-4008-a545-6bd686c088b5.png&w=1920&q=85',
]

const PROJECT_LABELS = [
  { id: '01', title: '微波炮制木香', tag: '国家级立项' },
  { id: '02', title: '未来飞行器挑战赛', tag: '省级获奖' },
  { id: '03', title: '智能音乐播放器', tag: '嵌入式开发' },
  { id: '04', title: 'K210 交通标识识别', tag: 'AI识别' },
  { id: '05', title: '智能门禁计数系统', tag: '系统开发' },
  { id: '06', title: '学生干部经历', tag: '学生工作' },
  { id: '07', title: '团队协作', tag: '团队协作' },
  { id: '08', title: '专业基础', tag: '技术基础' },
  { id: '09', title: '证书与技能', tag: '专业证书' },
  { id: '10', title: '实习目标', tag: '实习目标' },
]

function buildLayout(count, cols) {
  const rows = []
  let idx = 0
  while (idx < count) {
    const r = rows.length
    const a = (r * 2 + (r % 2)) % cols
    const row = new Array(cols).fill(-1)
    row[a] = idx++
    if (idx < count && r % 3 === 0) {
      let b = (a + 2) % cols
      if (b === a) b = (a + 1) % cols
      row[b] = idx++
    }
    rows.push(row)
  }
  return rows
}

export default function ArchiveGallery() {
  const containerRef = useRef(null)
  const spacerRef = useRef(null)
  const panelRef = useRef(null)
  const wrapRef = useRef(null)
  const videoLeftRef = useRef(null)
  const videoRightRef = useRef(null)
  const activeSideRef = useRef('right')
  const galleryImagesRef = useRef([])
  const [videoReady, setVideoReady] = useState(false)
  const [cols, setCols] = useState(4)

  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth
      if (w < 640) setCols(2)
      else if (w < 1024) setCols(3)
      else setCols(4)
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const rows = buildLayout(GALLERY_IMAGES.length, cols)

  useEffect(() => {
    const isMobile = window.innerWidth < 1024
    if (isMobile) return

    const vL = videoLeftRef.current
    const vR = videoRightRef.current
    if (!vL || !vR) return

    const onMouseMove = (e) => {
      const cx = window.innerWidth / 2
      const dead = Math.max(30, window.innerWidth * 0.05)
      const dx = e.clientX - cx
      const absDx = Math.abs(dx)

      if (absDx <= dead) return

      if (dx < 0) {
        if (activeSideRef.current !== 'right') {
          activeSideRef.current = 'right'
          vL.style.display = 'none'
          vR.style.display = 'block'
        }
        const range = cx - dead
        const progress = Math.min(1, Math.max(0, (cx - dead - e.clientX) / range))
        if (!vR.seeking && vR.duration) {
          vR.currentTime = progress * vR.duration
        }
      } else {
        if (activeSideRef.current !== 'left') {
          activeSideRef.current = 'left'
          vR.style.display = 'none'
          vL.style.display = 'block'
        }
        const range = window.innerWidth - cx - dead
        const progress = Math.min(1, Math.max(0, (e.clientX - cx - dead) / range))
        if (!vL.seeking && vL.duration) {
          vL.currentTime = progress * vL.duration
        }
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [videoReady])

  useEffect(() => {
    const isMobile = window.innerWidth < 1024
    if (!isMobile || !videoReady) return
    const vL = videoLeftRef.current
    const vR = videoRightRef.current
    if (!vL || !vR) return

    let current = 'left'
    vL.style.display = 'block'
    vR.style.display = 'none'
    vL.play()

    const switchVideo = () => {
      if (current === 'left') {
        vL.style.display = 'none'
        vR.style.display = 'block'
        vR.currentTime = 0
        vR.play()
        current = 'right'
      } else {
        vR.style.display = 'none'
        vL.style.display = 'block'
        vL.currentTime = 0
        vL.play()
        current = 'left'
      }
    }

    vL.addEventListener('ended', switchVideo)
    vR.addEventListener('ended', switchVideo)
    return () => {
      vL.removeEventListener('ended', switchVideo)
      vR.removeEventListener('ended', switchVideo)
    }
  }, [videoReady])

  useEffect(() => {
    const container = containerRef.current
    const spacer = spacerRef.current
    const panel = panelRef.current
    const wrap = wrapRef.current
    if (!container || !spacer || !panel || !wrap) return

    let maxScroll = 0
    let animId
    const cards = galleryImagesRef.current

    const calc = () => {
      const vh = window.innerHeight
      const totalRows = rows.length
      const cellH = vh * 0.4
      const gap = 16
      const gridH = totalRows * (cellH + gap)
      const wrapTop = Math.min(400, vh * 0.4)
      maxScroll = gridH + wrapTop + vh * 0.5
      const totalH = vh + maxScroll + 2 * vh
      spacer.style.height = totalH + 'px'
    }

    calc()
    window.addEventListener('resize', calc)

    const tick = () => {
      const vh = window.innerHeight
      const sy = window.scrollY
      const panelSlide = Math.min(1, sy / vh)

      panel.style.transform = `translateY(${(1 - panelSlide) * vh}px)`

      const vidContainer = container.querySelector('.ag__video-container')
      if (vidContainer) {
        vidContainer.style.visibility = sy > vh ? 'hidden' : 'visible'
      }

      if (sy > vh) {
        const phase2 = sy - vh
        const wrapTop = Math.min(400, vh * 0.4)
        wrap.style.transform = `translateY(${-phase2 + wrapTop}px)`
        panel.style.transform = 'translateY(0)'

        const outroStart = vh + maxScroll
        if (sy > outroStart) {
          const progress = Math.min(1, (sy - outroStart) / (vh * 0.8))
          const outro = container.querySelector('.ag__outro')
          if (outro) {
            outro.style.opacity = progress
            outro.style.pointerEvents = progress > 0.5 ? 'auto' : 'none'
          }
          const footer = container.querySelector('.ag__footer-overlay')
          if (footer) footer.style.opacity = progress
        } else {
          const outro = container.querySelector('.ag__outro')
          if (outro) {
            outro.style.opacity = 0
            outro.style.pointerEvents = 'none'
          }
          const footer = container.querySelector('.ag__footer-overlay')
          if (footer) footer.style.opacity = 0
        }

        cards.forEach((card) => {
          if (!card) return
          const rect = card.getBoundingClientRect()
          const top = rect.top
          const bottom = rect.bottom

          let enter = 1
          let exit = 1
          if (top < vh && bottom > 0) {
            enter = Math.min(1, (vh - top) / (vh * 0.6))
            exit = Math.min(1, bottom / (vh * 0.4))
          } else {
            enter = 0
            exit = 0
          }
          const s = Math.min(enter, exit)
          card.style.transform = `scale(${s})`
        })
      } else {
        cards.forEach((card) => {
          if (card) card.style.transform = 'scale(0)'
        })
        const outro = container.querySelector('.ag__outro')
        if (outro) {
          outro.style.opacity = 0
          outro.style.pointerEvents = 'none'
        }
        const footer = container.querySelector('.ag__footer-overlay')
        if (footer) footer.style.opacity = 0
      }

      animId = requestAnimationFrame(tick)
    }

    animId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', calc)
    }
  }, [rows])

  const setCardRef = useCallback((el, idx) => {
    galleryImagesRef.current[idx] = el
  }, [])

  return (
    <section id="archive-gallery" className="ag" ref={containerRef}>
      <div className="ag__spacer" ref={spacerRef} />

      <div className="ag__video-container">
        <video
          ref={videoLeftRef}
          src={VIDEOS.left}
          muted
          playsInline
          preload="auto"
          className="ag__video ag__video--left"
          style={{ display: 'none' }}
          onLoadedData={() => setVideoReady(true)}
        />
        <video
          ref={videoRightRef}
          src={VIDEOS.right}
          muted
          playsInline
          preload="auto"
          className="ag__video ag__video--right"
          style={{ display: 'block' }}
          onLoadedData={() => setVideoReady(true)}
        />
      </div>

      <div className="ag__ui">
        <div className="ag__caption">
          <span className="ag__caption-tag">作品集</span>
          <h2 className="ag__caption-title">项目精选</h2>
          <p className="ag__caption-desc">
            从国家级创新项目到嵌入式系统开发，<br />
            每一段经历都在塑造一个更好的工程师。
          </p>
        </div>
      </div>

      <div className="ag__panel" ref={panelRef}>
        <div className="ag__wrap" ref={wrapRef}>
          {rows.map((row, ri) => (
            <div className="ag__row" key={ri}>
              {row.map((imgIdx, ci) => {
                if (imgIdx === -1) {
                  return <div className="ag__cell ag__cell--empty" key={ci} />
                }
                const label = PROJECT_LABELS[imgIdx]
                const isLeft = ci < cols / 2
                return (
                  <div
                    className="ag__cell"
                    key={ci}
                    ref={(el) => setCardRef(el, imgIdx)}
                    style={{
                      transform: 'scale(0)',
                      transformOrigin: isLeft ? 'right bottom' : 'left bottom',
                    }}
                  >
                    <div className="ag__card">
                      <img
                        src={GALLERY_IMAGES[imgIdx]}
                        alt={label?.title || ''}
                        loading="lazy"
                        className="ag__card-img"
                      />
                      <div className="ag__card-overlay">
                        <span className="ag__card-id">{label?.id}</span>
                        <span className="ag__card-title">{label?.title}</span>
                        <span className="ag__card-tag">{label?.tag}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        <div className="ag__outro">
          <div className="ag__outro-inner">
            <h3 className="ag__outro-title">了解更多</h3>
            <p className="ag__outro-desc">
              每一次实践都是一次成长。<br />
              如果你对我的经历感兴趣，欢迎联系。
            </p>
            <a href="#contact" className="ag__outro-btn">{'联系我'}</a>
          </div>
        </div>
      </div>

      <div className="ag__footer-overlay">
        <div className="ag__footer-inner">
          <span>孔繁莎 2025</span>
          <span>向下滚动</span>
        </div>
      </div>
    </section>
  )
}

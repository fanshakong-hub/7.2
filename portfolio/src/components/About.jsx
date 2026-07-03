import MagicBento from './MagicBento'
import TiltedCard from './TiltedCard'
import ScrollFloat from './ScrollFloat'
import './About.css'

const ABOUT_CARDS = [
  {
    label: 'ABOUT',
    title: '孔繁莎',
    description: '',
    color: '#ffffff',
    children: (
      <TiltedCard>
        <div className="about-card__intro">
          <div className="about-card__avatar">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#c44a4a" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <div className="about-card__name-group">
            <h3 className="about-card__name">孔繁莎</h3>
            <p className="about-card__school">西华师范大学 · 电子信息科学与技术 · 大三</p>
            <p className="about-card__period">2023.09 — 2027.06</p>
            <div className="about-card__contact-links">
              <a href="mailto:kongfansha@126.com" className="about-card__link">kongfansha@126.com</a>
              <a href="tel:13618045473" className="about-card__link">13618045473</a>
              <span className="about-card__link">四川</span>
            </div>
          </div>
        </div>
      </TiltedCard>
    )
  },
  {
    label: 'CONTACT',
    title: '联系方式',
    description: '',
    color: '#ffffff',
    children: (
      <TiltedCard>
        <div className="about-card__contact">
          <div className="about-card__courses">
            <span className="about-card__courses-label">核心课程</span>
            <span className="about-card__courses-text">嵌入式系统、单片机原理、电路分析、信号与系统、数字信号处理、数据结构、EDA技术应用等</span>
          </div>
        </div>
      </TiltedCard>
    )
  },
  {
    label: '04',
    title: 'Leadership Roles',
    description: '',
    color: '#ffffff',
    children: (
      <TiltedCard>
        <div className="about-card__leadership">
          <span className="about-card__stat-n" style={{color:'var(--accent)',fontSize:'13px',fontWeight:500,letterSpacing:'2px',textTransform:'uppercase'}}>优势</span>
          <div className="about-card__bio-text">
            <p>电子信息专业背景，具备嵌入式系统、单片机原理、电路分析等核心知识。带领国家级创新项目成功立项，获得省级竞赛三等奖。熟悉 AI 产品从数据到模型到部署的完整流程。</p>
            <p>做事细心严谨，责任心强，擅长文档整理、数据核对与事务协调。学习意愿强，希望在互联网/科技大厂长线成长。</p>
          </div>
        </div>
      </TiltedCard>
    )
  },
  {
    label: '01',
    title: '1',
    description: 'National Project',
    color: '#ffffff',
  },
  {
    label: '02',
    title: '2',
    description: 'Provincial Awards',
    color: '#ffffff',
  },
  {
    label: '03',
    title: '5+',
    description: 'Projects',
    color: '#ffffff',
  },
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="section-container">
        <div className="about__header">
          <span className="section-label">
            <ScrollFloat animationDuration={1} stagger={0.03} scrollStart="center bottom+=50%" scrollEnd="bottom bottom-=40%">ABOUT</ScrollFloat>
          </span>
          <h2 className="section-title">
            <ScrollFloat animationDuration={1} stagger={0.03} scrollStart="center bottom+=50%" scrollEnd="bottom bottom-=40%">个人简介</ScrollFloat>
          </h2>
          <p className="section-desc">
            <ScrollFloat animationDuration={1} stagger={0.03} scrollStart="center bottom+=50%" scrollEnd="bottom bottom-=40%">电子信息专业背景，具备嵌入式开发与AI产品基础认知，做事细心严谨，执行力强。</ScrollFloat>
          </p>
        </div>

        <MagicBento
          cardData={ABOUT_CARDS}
          textAutoHide={false}
          enableStars={false}
          enableSpotlight={true}
          enableBorderGlow={true}
          enableTilt={false}
          enableMagnetism={true}
          clickEffect={true}
          spotlightRadius={350}
          glowColor="196, 74, 74"
        />
      </div>
    </section>
  )
}

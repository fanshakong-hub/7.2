import ScrollFloat from './ScrollFloat'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__bg">
        <div className="contact__glow" />
      </div>
      <div className="container contact__inner">
        <div className="contact__content">
          <span className="section-label">
            <ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">Contact</ScrollFloat>
          </span>
          <h2 className="contact__title">
            <ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">Let's Work Together</ScrollFloat>
          </h2>
          <p className="contact__desc">
            <ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">正在寻找实习机会，希望加入互联网或科技领域的团队。如果你对我的经历感兴趣，欢迎随时联系。</ScrollFloat>
          </p>
          <div className="contact__links">
            <a href="mailto:kongfansha@126.com" className="contact__link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <span><ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">kongfansha@126.com</ScrollFloat></span>
            </a>
            <a href="tel:13618045473" className="contact__link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span><ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">13618045473</ScrollFloat></span>
            </a>
          </div>
        </div>
        
      </div>
      <footer className="contact__footer">
        <div className="container contact__footer-inner">
          <span>&copy; 2025 Kong Fansha</span>
          <span>Built with React</span>
        </div>
      </footer>
    </section>
  )
}

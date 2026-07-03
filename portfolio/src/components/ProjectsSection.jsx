import { useState } from 'react'
import BounceCards from './BounceCards'
import ScrollFloat from './ScrollFloat'
import './ProjectsSection.css'

const PROJECTS = [
  {
    id: 1,
    title: '微波炮制木香',
    keyword: 'National\nProject',
    tag: '国家级 · 组长',
    period: '2024.12 — 2026.04',
    desc: '国家级大学生创新创业训练计划。利用微波加热技术保留木香药材更多药效，实现低成本高药效。',
    points: ['统筹团队，负责项目整体规划、任务分配与进度把控，推动项目成功申报国家级立项', '主导数据采集、图像分析与资料整合，梳理试验并提炼关键结论', '负责申报材料撰写与成果输出，明确项目价值与创新点，高效推进项目落地'],
    images: [
      '/project-1.png',
      '/project-1b.png',
    ],
  },
  {
    id: 2,
    title: '未来飞行器挑战赛',
    keyword: 'Drone\nInnovation',
    tag: '省级三等奖 · 组长',
    period: '2025.09 — 2025.12',
    desc: '2025年川渝大学生未来飞行器挑战赛创新创业赛道。微波加热与无人机结合，可做到低输入高输出。',
    points: ['统筹团队完成无人机创新应用方案设计，负责项目整体规划与进度管理，确保方案按时落地', '参与数据处理与方案优化，分析关键数据并调整方案细节，提升项目可行性与稳定性', '负责产品方案设计与路演展示，清晰陈述技术逻辑、应用场景与商业价值，获省级三等奖'],
    images: [
      '/project-2a.png',
      '/project-2b.png',
    ],
  },
  {
    id: 3,
    title: '智能音乐播放器',
    keyword: 'Smart\nPlayer',
    tag: '组长 · 实训',
    period: '2024.12',
    desc: '基于单片机的音乐播放器系统设计，负责按键输入模块开发，实现播放、切换、返回等交互功能。',
    points: ['参与基于单片机的音乐播放器系统设计，负责按键输入模块开发，实现播放、切换、返回等交互功能', '完成需求分析、模块分工、系统联调，解决按键响应延迟、播放异常等问题', '熟悉产品从需求→设计→开发→调试→上线的完整流程，具备基础产品思维与问题排查能力'],
    images: [
      '/project-3.png',
      '/project-3b.png',
    ],
  },
  {
    id: 4,
    title: 'K210 交通标识识别',
    keyword: 'AI\nRecognition',
    tag: '成员 · AI',
    period: '2025.05',
    desc: '参与 AI 图像识别系统开发，负责单片机控制、LED 指示、代码整理等模块。',
    points: ['参与 AI 图像识别系统开发，负责单片机控制、LED 指示、代码整理等模块', '完成系统联调，解决串口通信不稳定、模型识别异常等问题', '熟悉 AI 产品从数据→模型→部署→落地的完整流程，具备 AI 产品基础认知'],
    images: [
      '/project-4.png',
      '/project-4b.png',
    ],
  },
  {
    id: 5,
    title: '智能门禁计数系统',
    keyword: 'Access\nControl',
    tag: '成员 · 综合实训',
    period: '2025.12',
    desc: '负责核心代码编译，实现红外双向进出识别、人数统计、舵机自动开关门功能。',
    points: ['负责核心代码编译，实现红外双向进出识别、人数统计、舵机自动开关门功能', '参与系统需求分析、模块分工与联调，解决红外感应、声光提示等问题', '提升逻辑拆解、问题排查、团队协作与项目推进能力'],
    images: [
      '/project-5.png',
      '/project-5b.png',
    ],
  },
]

const transformStyles = [
  'rotate(5deg) translate(-270px)',
  'rotate(0deg) translate(-135px)',
  'rotate(-5deg)',
  'rotate(5deg) translate(135px)',
  'rotate(-5deg) translate(270px)',
]

const containerWidth = 850
const containerHeight = 480

export default function ProjectsSection() {
  const [selected, setSelected] = useState(null)

  const handleCardClick = (idx) => {
    setSelected(PROJECTS[idx])
  }

  return (
    <section id="projects" className="ps">
      <div className="section-container">
        <div className="ps__header">
          <span className="section-label">
            <ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">PROJECTS</ScrollFloat>
          </span>
          <h2 className="section-title">
            <ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">精选项目</ScrollFloat>
          </h2>
          <p className="section-desc">
            <ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">从国家级创新项目到嵌入式系统开发，涵盖硬件、AI、物联网等多个领域。</ScrollFloat>
          </p>
        </div>

        <div className="ps__content" style={{ display: 'flex', justifyContent: 'center' }}>
          <BounceCards
            className="ps__bounce"
            images={PROJECTS.map(function(p) { return p.images[0]; })}
            keywords={PROJECTS.map(function(p) { return p.keyword; })}
            containerWidth={containerWidth}
            containerHeight={containerHeight}
            animationDelay={0.8}
            animationStagger={0.08}
            easeType="elastic.out(1, 0.5)"
            transformStyles={transformStyles}
            enableHover
            onCardClick={handleCardClick}
          />
        </div>

        {selected && (
          <div className="ps__detail-overlay" onClick={function() { setSelected(null); }}>
            <div className="ps__detail" onClick={function(e) { e.stopPropagation(); }}>
              <button className="ps__detail-close" onClick={function() { setSelected(null); }}>✕</button>
              <span className="ps__detail-tag">{selected.tag}</span>
              <h3 className="ps__detail-title">{selected.title}</h3>
              <span className="ps__detail-period">{selected.period}</span>
              <p className="ps__detail-desc">{selected.desc}</p>
              <ul className="ps__detail-points">
                {selected.points.map(function(pt, i) {
                  return <li key={i} className="ps__detail-point">{pt}</li>;
                })}
              </ul>
              <div className="ps__detail-images">
                {selected.images.map(function(img, i) {
                  return <img key={i} src={img + '?v=2'} alt="" className="ps__detail-img" />;
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

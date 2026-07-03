import SpotlightCard from './SpotlightCard'
import ScrollFloat from './ScrollFloat'
import './Experience.css'

const EXPERIENCES = [
  {
    period: '2023.06 — 2025.03',
    title: '校学生会文娱部',
    role: '副部长',
    desc: '统筹校园大型活动（元旦晚会、运动会开幕式、毕业晚会）的整体流程，负责节目统筹、人员对接与进度把控，确保活动顺利落地。处理活动中的突发状况，协调解决流程、人员等问题，保障活动高效推进。参与活动宣传策划（迎新晚会、校园文化节），负责宣传物料与流程规划，提升活动影响力。',
    tags: ['活动统筹', '宣传策划', '团队管理'],
  },
  {
    period: '2025.03 — 2026.03',
    title: '校资助中心媒体宣传部',
    role: '学生助理',
    desc: '负责奖学金、助学金等学生资助材料的收集、审核、整理与信息录入，完成数据统计与文件归档，确保信息准确无误。协助部门日常行政与宣传工作，包括公众号运营、视频剪辑、活动通知与值班接待，熟练完成表格统计、文件排版等事务。参与“繁花训练营”校际交流活动的执行，协助活动组织与现场协调，保障交流活动顺利开展。',
    tags: ['行政事务', '材料审核', '宣传运营'],
  },

]

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="section-container">
        <div className="exp__header">
          <span className="section-label">
            <ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">EXPERIENCE</ScrollFloat>
          </span>
          <h2 className="section-title">
            <ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">校园经历</ScrollFloat>
          </h2>
          <p className="section-desc">
            <ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">从项目实践到竞赛历练，积累技术经验与团队协作能力。</ScrollFloat>
          </p>
        </div>

        <div className="exp__timeline">
          {EXPERIENCES.map((exp, i) => (
            <div className="exp__card" key={i}>
              <div className="exp__card-line">
                <div className="exp__dot" />
                {i < EXPERIENCES.length - 1 && <div className="exp__connector" />}
              </div>
              <SpotlightCard spotlightColor="rgba(196, 74, 74, 0.4)" className="exp__card-body">
                <div className="exp__card-meta">
                  <span className="exp__period">{exp.period}</span>
                  <span className="exp__role">{exp.role}</span>
                </div>
                <h3 className="exp__card-title">{exp.title}</h3>
                <p className="exp__card-desc">{exp.desc}</p>
                <div className="exp__card-tags">
                  {exp.tags.map((tag, j) => (
                    <span key={j} className="exp__tag">{tag}</span>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

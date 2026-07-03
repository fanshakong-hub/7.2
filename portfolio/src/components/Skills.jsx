import Stepper, { Step } from "./Stepper";
import ScrollFloat from "./ScrollFloat";
import "./Skills.css";

const SKILL_STEPS = [
  {
    title: "嵌入式开发",
    desc: "掌握单片机原理与系统设计，具备 STM32 / K210 开发与硬件调试经验，能独立完成系统联调与问题排查。了解嵌入式产品从需求到上线的完整流程，具备基础产品思维。",
    tags: ["STM32 / K210", "C 语言", "硬件调试", "系统联调"],
  },
  {
    title: "AI 与数据处理",
    desc: "了解 AI 产品从数据到模型到部署的完整流程。参与过图像识别系统的嵌入式端开发。",
    tags: ["图像识别", "Python", "数据处理", "模型部署"],
  },
  {
    title: "电路与信号",
    desc: "有扎实的电路分析、信号与系统理论基础，了解 EDA 技术与 PCB 设计。",
    tags: ["电路分析", "信号处理", "EDA 技术", "PCB 基础"],
  },
  {
    title: "项目管理",
    desc: "多次担任项目组长，统筹团队、把控进度、协调分工。具备产品思维与推进能力。",
    tags: ["项目规划", "团队协调", "进度管理", "成果输出"],
  },
  {
    title: "沟通表达",
    desc: "从竞赛路演到活动策划，从材料撰写到日常协作，能清晰表达技术逻辑与商业价值。",
    tags: ["路演展示", "材料撰写", "活动策划", "跨部门沟通"],
  },
  {
    title: "办公与工具",
    desc: "熟练使用 Excel、Word 等办公软件，擅长数据统计、文档排版与信息管理。",
    tags: ["Excel / Word", "数据统计", "文档管理", "PPT 制作"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="section-container">
        <div className="skills__header">
          <span className="section-label">
            <ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">SKILLS</ScrollFloat>
          </span>
          <h2 className="section-title">
            <ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">个人优势</ScrollFloat>
          </h2>
          <p className="section-desc">
            <ScrollFloat animationDuration={1.5} stagger={0.06} scrollStart="top 90%">技术硬实力与团队软实力的结合。</ScrollFloat>
          </p>
        </div>

        <div className="skills__merged-card">
          <Stepper initialStep={1} backButtonText="上一点" nextButtonText="下一点">
            {SKILL_STEPS.map((step, i) => (
              <Step key={i}>
                <div className="skills__step-content">
                  <span className="skills__step-index">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="skills__step-title">{step.title}</h3>
                  <p className="skills__step-desc">{step.desc}</p>
                  <div className="skills__step-tags">
                    {step.tags.map((tag, j) => (
                      <span key={j} className="skills__step-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </Step>
            ))}
          </Stepper>
        </div>
      </div>
    </section>
  );
}

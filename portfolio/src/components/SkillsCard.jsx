import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, Box, Center } from '@react-three/drei'
import * as THREE from 'three'
import './SkillsCard.css'

function Card({ title, desc, tags, color, position, index }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const targetRot = useRef(0)

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.rotation.y += (targetRot.current - meshRef.current.rotation.y) * 0.08
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.002
    }
  })

  targetRot.current = hovered ? 0.3 : 0

  return (
    <group
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Card body */}
      <mesh>
        <boxGeometry args={[1.6, 2.2, 0.05]} />
        <meshPhysicalMaterial
          color={color || '#1a1414'}
          metalness={0.6}
          roughness={0.3}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
        />
      </mesh>
      {/* Border */}
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[1.5, 2.1, 0.01]} />
        <meshPhysicalMaterial
          color="#2a2020"
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>
      {/* Title text on card */}
      <Center position={[0, 0.5, 0.06]}>
        <Text
          fontSize={0.18}
          color="#e8e0d8"
          font={undefined}
          anchorX="center"
          anchorY="middle"
          maxWidth={1.3}
        >
          {title}
        </Text>
      </Center>
      {/* Tags on card */}
      {tags.slice(0, 3).map((tag, i) => (
        <Center key={i} position={[0, -0.1 - i * 0.3, 0.06]}>
          <Text
            fontSize={0.1}
            color="#8a7a70"
            anchorX="center"
            anchorY="middle"
          >
            {tag}
          </Text>
        </Center>
      ))}
    </group>
  )
}

const SKILLS_DATA = [
  { title: '嵌入式开发', desc: 'MCU, STM32, K210', tags: ['C语言', '硬件调试', '系统联调'], color: '#1a1418' },
  { title: 'AI与数据', desc: '图像识别, 数据处理', tags: ['Python', '模型部署', 'K210'], color: '#14181a' },
  { title: '电路与信号', desc: '电路分析, EDA技术', tags: ['信号处理', 'PCB', '调试'], color: '#18141a' },
  { title: '项目管理', desc: '团队协调, 进度管理', tags: ['路演展示', '文档输出', '沟通'], color: '#1a1814' },
  { title: '沟通表达', desc: '路演, 材料撰写', tags: ['活动策划', '跨部门', '协调'], color: '#141a18' },
  { title: '办公与工具', desc: 'Excel, Word, PPT', tags: ['数据统计', '文档管理', '排版'], color: '#1a1414' },
]

export default function SkillsCards() {
  return (
    <div className="skills-cards-wrapper">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), 0)}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <directionalLight position={[-3, -3, 2]} intensity={0.4} />
        <pointLight position={[0, 3, 3]} intensity={0.5} color="#c44a4a" />

        {SKILLS_DATA.map((skill, i) => {
          const angle = (i / SKILLS_DATA.length) * Math.PI * 2
          const radius = 3.5
          return (
            <Card
              key={i}
              index={i}
              title={skill.title}
              desc={skill.desc}
              tags={skill.tags}
              color={skill.color}
              position={[Math.sin(angle) * radius, Math.cos(angle) * radius * 0.5 - 0.5, 0]}
            />
          )
        })}
      </Canvas>
    </div>
  )
}
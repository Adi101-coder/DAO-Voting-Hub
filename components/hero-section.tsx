"use client"

import { useState, useEffect, useRef, Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Lightbulb,
  MessageSquare,
  Vote,
  CheckCircle,
  Settings,
  Shield,
  Megaphone,
  TrendingUp,
  ArrowRight,
  Users,
  Zap,
  Globe,
} from "lucide-react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"

function EnhancedFlowingWaves() {
  const wave1Ref = useRef<THREE.Mesh>(null)
  const wave2Ref = useRef<THREE.Mesh>(null)
  const wave3Ref = useRef<THREE.Mesh>(null)
  const { mouse, viewport } = useThree()

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const mouseX = (mouse.x * viewport.width) / 2
    const mouseY = (mouse.y * viewport.height) / 2

    if (wave1Ref.current) {
      // More complex wave animations with mouse interaction
      wave1Ref.current.rotation.z = Math.sin(time * 0.3) * 0.15 + mouseX * 0.01
      wave1Ref.current.position.x = Math.sin(time * 0.2) * 0.8 + mouseX * 0.1
      wave1Ref.current.position.y = Math.cos(time * 0.15) * 0.5 + mouseY * 0.05

      if (wave1Ref.current.geometry?.attributes?.position) {
        const positions = wave1Ref.current.geometry.attributes.position.array as Float32Array
        for (let i = 0; i < positions.length; i += 3) {
          const x = positions[i]
          const y = positions[i + 1]
          positions[i + 2] = Math.sin(x * 0.3 + time * 0.5) * Math.cos(y * 0.2 + time * 0.3) * 0.8
        }
        wave1Ref.current.geometry.attributes.position.needsUpdate = true
      }
    }

    if (wave2Ref.current) {
      wave2Ref.current.rotation.z = Math.sin(time * 0.4 + Math.PI) * 0.2 + mouseY * 0.008
      wave2Ref.current.position.x = Math.cos(time * 0.25) * 1.0 + mouseX * 0.08
      wave2Ref.current.position.y = Math.sin(time * 0.2) * 0.6 + mouseY * 0.04

      if (wave2Ref.current.geometry?.attributes?.position) {
        const positions = wave2Ref.current.geometry.attributes.position.array as Float32Array
        for (let i = 0; i < positions.length; i += 3) {
          const x = positions[i]
          const y = positions[i + 1]
          positions[i + 2] = Math.cos(x * 0.25 + time * 0.7) * Math.sin(y * 0.3 + time * 0.4) * 0.6
        }
        wave2Ref.current.geometry.attributes.position.needsUpdate = true
      }
    }

    if (wave3Ref.current) {
      wave3Ref.current.rotation.z = Math.cos(time * 0.35) * 0.18 + mouseX * 0.006
      wave3Ref.current.position.x = Math.sin(time * 0.18) * 0.9 + mouseX * 0.06
      wave3Ref.current.position.y = Math.cos(time * 0.22) * 0.7 + mouseY * 0.03

      if (wave3Ref.current.geometry?.attributes?.position) {
        const positions = wave3Ref.current.geometry.attributes.position.array as Float32Array
        for (let i = 0; i < positions.length; i += 3) {
          const x = positions[i]
          const y = positions[i + 1]
          positions[i + 2] = Math.sin(x * 0.4 + time * 0.6) * Math.cos(y * 0.35 + time * 0.5) * 0.4
        }
        wave3Ref.current.geometry.attributes.position.needsUpdate = true
      }
    }
  })

  const createEnhancedWaveGeometry = (scale: number) => {
    const geometry = new THREE.PlaneGeometry(scale * 10, scale * 8, 32, 24)
    return geometry
  }

  return (
    <group>
      <mesh ref={wave1Ref} position={[2, 2.5, -8]}>
        <planeGeometry args={[14, 11.2, 32, 24]} />
        <meshStandardMaterial
          color="#bfdbfe"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
          roughness={0.1}
          metalness={0.2}
        />
      </mesh>

      <mesh ref={wave2Ref} position={[-1, 1, -6]}>
        <planeGeometry args={[12, 9.6, 32, 24]} />
        <meshStandardMaterial
          color="#60a5fa"
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
          roughness={0.2}
          metalness={0.15}
        />
      </mesh>

      <mesh ref={wave3Ref} position={[1, 0.5, -4]}>
        <planeGeometry args={[10, 8, 32, 24]} />
        <meshStandardMaterial
          color="#3b82f6"
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
    </group>
  )
}

function DynamicLighting() {
  const lightRef = useRef<THREE.PointLight>(null)
  const light2Ref = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    const time = state.clock.elapsedTime

    if (lightRef.current) {
      lightRef.current.intensity = 0.8 + Math.sin(time * 0.5) * 0.3
      lightRef.current.position.x = 10 + Math.sin(time * 0.3) * 5
      lightRef.current.position.y = 10 + Math.cos(time * 0.4) * 3
    }

    if (light2Ref.current) {
      light2Ref.current.intensity = 0.4 + Math.cos(time * 0.7) * 0.2
      light2Ref.current.position.x = -10 + Math.cos(time * 0.2) * 4
      light2Ref.current.position.y = -10 + Math.sin(time * 0.3) * 2
    }
  })

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight ref={lightRef} position={[10, 10, 10]} intensity={0.8} color="#60a5fa" />
      <pointLight ref={light2Ref} position={[-10, -10, -5]} intensity={0.4} color="#3b82f6" />
      <directionalLight position={[0, 5, 5]} intensity={0.5} color="#dbeafe" />
      <spotLight position={[0, 20, 0]} angle={0.3} penumbra={1} intensity={0.3} color="#93c5fd" castShadow />
    </>
  )
}

function EnhancedScene() {
  return (
    <>
      <DynamicLighting />
      <EnhancedFlowingWaves />
      <fog attach="fog" args={["#f0f9ff", 5, 25]} />
    </>
  )
}

export function HeroSection() {
  const [currentStep, setCurrentStep] = useState(2)
  const [animatedStats, setAnimatedStats] = useState({ proposals: 0, members: 0, votes: 0 })

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedStats({ proposals: 247, members: 12500, votes: 89300 })
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  const steps = [
    { icon: Lightbulb, label: "Idea", completed: true },
    { icon: MessageSquare, label: "Discussion", completed: true },
    { icon: Vote, label: "Voting", completed: false, active: true },
    { icon: Vote, label: "Review", completed: false },
    { icon: CheckCircle, label: "Implemented", completed: false },
  ]

  const features = [
    {
      icon: Settings,
      title: "Decentralized Governance",
      description: "Community-driven decision making with transparent voting mechanisms and proposal systems.",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      icon: Shield,
      title: "Secure Voting",
      description: "Blockchain-based voting ensures transparency, immutability, and trust in every decision.",
      gradient: "from-indigo-500 to-indigo-600",
    },
    {
      icon: Megaphone,
      title: "Community Voice",
      description: "Every member has a voice in shaping the future direction of our decentralized platform.",
      gradient: "from-cyan-500 to-cyan-600",
    },
    {
      icon: TrendingUp,
      title: "Growth & Innovation",
      description: "Continuous improvement through community feedback and innovative governance solutions.",
      gradient: "from-blue-600 to-blue-700",
    },
  ]

  const proposals = [
    { title: "Platform Fee Reduction", percentage: 78, status: "YES", color: "bg-blue-500", timeLeft: "2d 14h" },
    { title: "Community Treasury Allocation", percentage: 65, status: "YES", color: "bg-blue-500", timeLeft: "5d 8h" },
    { title: "New Governance Model", percentage: 42, status: "NO", color: "bg-gray-300", timeLeft: "1d 3h" },
  ]

  const stats = [
    { icon: Vote, label: "Active Proposals", value: animatedStats.proposals, suffix: "+" },
    { icon: Users, label: "Community Members", value: animatedStats.members, suffix: "+" },
    { icon: Zap, label: "Total Votes Cast", value: animatedStats.votes, suffix: "+" },
  ]

  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-40">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 75 }}
          style={{ background: "transparent" }}
          dpr={[1, 2]}
          performance={{ min: 0.5 }}
        >
          <Suspense fallback={null}>
            <EnhancedScene />
          </Suspense>
        </Canvas>
      </div>

      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-r from-blue-200 to-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-r from-indigo-200 to-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-500"></div>

      {/* Hero Content */}
      <div className="flex-1 pt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 rounded-full text-sm font-medium mb-8 border border-blue-200 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-pulse"></div>
              <Globe className="w-4 h-4 mr-2" />
              DUV DAO - Decentralized Governance Platform
            </div>

            <h1 className="text-6xl lg:text-8xl font-bold text-gray-900 mb-8 leading-tight tracking-tight">
              Shape the Future with
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 bg-clip-text text-transparent animate-gradient">
                Decentralized Decisions
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
              Join DUV DAO to participate in transparent governance, vote on proposals, and help build the future of
              decentralized decision-making. Your voice matters in our community-driven platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-10 py-5 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Explore Proposals
                <ArrowRight className="ml-3 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-blue-200 text-blue-700 hover:bg-blue-50 px-10 py-5 text-lg font-semibold bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Learn More
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div
                    key={index}
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center justify-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">
                      {stat.value.toLocaleString()}
                      {stat.suffix}
                    </div>
                    <div className="text-gray-600 font-medium">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-xl border border-blue-100">
            <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center">Proposal Lifecycle</h3>
            <div className="flex items-center justify-between mb-8">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={index} className="flex flex-col items-center relative">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-500 transform hover:scale-110 ${
                        step.completed
                          ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg"
                          : step.active
                            ? "bg-blue-100 text-blue-600 border-3 border-blue-600 shadow-md"
                            : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <span
                      className={`text-sm font-semibold ${
                        step.completed || step.active ? "text-gray-900" : "text-gray-500"
                      }`}
                    >
                      {step.label}
                    </span>
                    {index < steps.length - 1 && (
                      <div className="absolute top-8 left-full w-full h-1 bg-gray-200 -z-10 rounded-full">
                        <div
                          className={`h-full bg-gradient-to-r from-blue-600 to-blue-700 rounded-full transition-all duration-700 ${
                            step.completed ? "w-full" : "w-0"
                          }`}
                        ></div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Key Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover the powerful features that make DUV DAO the leading platform for decentralized governance
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card
                  key={index}
                  className="bg-white/90 backdrop-blur-sm border-blue-100 hover:shadow-xl transition-all duration-300 hover:border-blue-200 transform hover:-translate-y-2 group"
                >
                  <CardHeader className="text-center">
                    <div
                      className={`w-18 h-18 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                    >
                      <Icon className="h-9 w-9 text-white" />
                    </div>
                    <CardTitle className="text-xl text-gray-900 mb-2">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 text-center leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Active Proposals</h2>
            <p className="text-xl text-gray-600">
              Participate in ongoing governance decisions and make your voice heard
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {proposals.map((proposal, index) => (
              <Card
                key={index}
                className="bg-white/90 backdrop-blur-sm border-blue-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <CardHeader>
                  <CardTitle className="text-lg text-gray-900 mb-6">{proposal.title}</CardTitle>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-gray-700">{proposal.percentage}%</span>
                      <span
                        className={`font-semibold px-2 py-1 rounded-full text-xs ${proposal.status === "YES" ? "text-blue-700 bg-blue-100" : "text-gray-600 bg-gray-100"}`}
                      >
                        Voted {proposal.status}
                      </span>
                    </div>
                    <Progress value={proposal.percentage} className="h-3" />
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{proposal.timeLeft} remaining</span>
                      <span>1,247 votes</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300">
                    Vote Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

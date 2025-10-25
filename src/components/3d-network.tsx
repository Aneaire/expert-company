'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float, PerspectiveCamera } from '@react-three/drei'
import { useRef, useMemo, useState, useEffect } from 'react'
import * as THREE from 'three'

interface NodeData {
  id: number
  position: [number, number, number]
  layer: number
  size: number
  color: string
  isCenter?: boolean
}

interface ConnectionData {
  from: [number, number, number]
  to: [number, number, number]
  opacity: number
}

function NetworkNode({ node, isHovered, mousePosition }: { 
  node: NodeData; 
  isHovered: boolean; 
  mousePosition: { x: number; y: number } 
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  // Calculate distance from mouse to node
  const distanceFromMouse = useMemo(() => {
    const nodeScreenX = node.position[0] / 5 // Normalize to screen space
    const nodeScreenY = node.position[1] / 5
    const distance = Math.sqrt(
      Math.pow(mousePosition.x - nodeScreenX, 2) + 
      Math.pow(mousePosition.y - nodeScreenY, 2)
    )
    return Math.max(0, 1 - distance)
  }, [mousePosition, node.position])
  
  // Depth-based mouse influence - front moves more, back stays centered
  const mouseInfluencedPosition = useMemo(() => {
    // Calculate depth factor (0 = back, 1 = front)
    const depthFactor = (node.position[2] + 6) / 12 // Normalize Z from -6 to 6 to 0-1
    
    // Front layers follow mouse more, back layers stay centered
    const mouseInfluence = depthFactor * 1.8 // Reduced from 2.5 for smoother movement
    
    return [
      node.position[0] + mousePosition.x * mouseInfluence,
      node.position[1] + mousePosition.y * mouseInfluence,
      node.position[2]
    ] as [number, number, number]
  }, [node.position, mousePosition])
  
  return (
    <Float 
      speed={2} 
      rotationIntensity={0.5} 
      floatIntensity={0.5}
    >
      <mesh
        ref={meshRef}
        position={mouseInfluencedPosition}
        scale={isHovered ? 1.5 : 1 + distanceFromMouse * 0.2}
      >
        <sphereGeometry args={[node.size, 32, 32]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={node.isCenter ? 0.4 : 0.15 + distanceFromMouse * 0.2}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={node.isCenter ? 0.6 : 0.3 + distanceFromMouse * 0.2}
        />
      </mesh>
      {node.isCenter && (
        <pointLight
          position={mouseInfluencedPosition}
          color={node.color}
          intensity={0.8 + distanceFromMouse * 0.5}
          distance={8}
        />
      )}
    </Float>
  )
}

function NetworkConnection({ from, to, opacity }: ConnectionData) {
  const line = useMemo(() => {
    const points = [
      new THREE.Vector3(...from),
      new THREE.Vector3(...to)
    ]
    const geometry = new THREE.BufferGeometry().setFromPoints(points)
    
    // Random width for depth variation
    const randomWidth = 0.5 + Math.random() * 2.5 // Random width between 0.5 and 3
    
    const material = new THREE.LineBasicMaterial({
      color: "#8B5CF6",
      opacity: opacity * 1.5, // Increase visibility
      transparent: true,
      linewidth: randomWidth
    })
    return new THREE.Line(geometry, material)
  }, [from, to])

  return <primitive object={line} />
}

function Network3D() {
  const [hoveredNode, setHoveredNode] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1
      })
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const { nodes, connections } = useMemo(() => {
    const nodes: NodeData[] = []
    const connections: ConnectionData[] = []
    
    const layers = 4
    const nodesPerLayer = 8
    const layerSpacing = 4
    const radius = 3
    
    let nodeIdCounter = 0
    
    // Create nodes in 3D layers
    for (let layer = 0; layer < layers; layer++) {
      const z = (layer - layers / 2) * layerSpacing
      
      // Create circular arrangement
      for (let i = 0; i < nodesPerLayer; i++) {
        const angle = (i / nodesPerLayer) * Math.PI * 2
        const wobble = Math.sin(angle * 3 + layer) * 0.5
        const layerRadius = radius * (1 + layer * 0.2)
        
        nodes.push({
          id: nodeIdCounter++,
          position: [
            Math.cos(angle) * (layerRadius + wobble),
            Math.sin(angle) * (layerRadius + wobble),
            z
          ],
          layer,
          size: 0.08 - layer * 0.01,
          color: layer === 0 ? '#EC4899' : layer === 1 ? '#8B5CF6' : layer === 2 ? '#06B6D4' : '#10B981'
        })
      }
      
      // Add center node
      nodes.push({
        id: nodeIdCounter++,
        position: [0, 0, z],
        layer,
        size: 0.12 - layer * 0.015,
        color: '#ffffff',
        isCenter: true
      })
    }
    
    // Create connections
    nodes.forEach((node, i) => {
      // Connect to nodes in same layer
      nodes.forEach((targetNode, j) => {
        if (j <= i || node.layer !== targetNode.layer) return
        
        const distance = Math.sqrt(
          Math.pow(targetNode.position[0] - node.position[0], 2) +
          Math.pow(targetNode.position[1] - node.position[1], 2) +
          Math.pow(targetNode.position[2] - node.position[2], 2)
        )
        
        if (distance < 4) {
          connections.push({
            from: node.position,
            to: targetNode.position,
            opacity: 0.5 - node.layer * 0.08
          })
        }
      })
      
      // Connect to adjacent layers
      nodes.forEach((targetNode, j) => {
        if (Math.abs(targetNode.layer - node.layer) !== 1) return
        
        const distance = Math.sqrt(
          Math.pow(targetNode.position[0] - node.position[0], 2) +
          Math.pow(targetNode.position[1] - node.position[1], 2) +
          Math.pow(targetNode.position[2] - node.position[2], 2)
        )
        
        if (distance < 5) {
          connections.push({
            from: node.position,
            to: targetNode.position,
            opacity: 0.3 - Math.abs(targetNode.layer - node.layer) * 0.08
          })
        }
      })
    })
    
    return { nodes, connections }
  }, [])

  return (
    <group 
      rotation={[
        0.1 + mousePosition.y * 0.05, 
        mousePosition.x * 0.15, 
        0
      ]}
    >
      {/* Connections */}
      {connections.map((connection, index) => (
        <NetworkConnection
          key={`connection-${index}`}
          from={connection.from}
          to={connection.to}
          opacity={connection.opacity}
        />
      ))}
      
      {/* Nodes */}
      {nodes.map((node) => (
        <NetworkNode
          key={`node-${node.id}`}
          node={node}
          isHovered={hoveredNode === node.id}
          mousePosition={mousePosition}
        />
      ))}
    </group>
  )
}

export function ThreeDNetwork() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1
      })
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])
  
  return (
    <div className="absolute inset-0">
      <Canvas>
        <PerspectiveCamera 
          makeDefault 
          position={[0, 0, 12]} 
        />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
        />
        
        {/* Dynamic lighting that follows mouse */}
        <ambientLight intensity={0.3} />
        <pointLight 
          position={[10 + mousePosition.x * 5, 10 + mousePosition.y * 5, 10]} 
          intensity={1} 
          color="#8B5CF6" 
        />
        <pointLight 
          position={[-10 + mousePosition.x * 3, -10 + mousePosition.y * 3, -10]} 
          intensity={0.5} 
          color="#06B6D4" 
        />
        <spotLight
          position={[mousePosition.x * 8, 10 + mousePosition.y * 5, 0]}
          angle={0.3}
          penumbra={1}
          intensity={0.5 + Math.abs(mousePosition.x) * 0.3}
          color="#EC4899"
        />
        
        {/* 3D Network */}
        <Network3D />
        
        {/* Background */}
        <mesh position={[0, 0, -10]}>
          <planeGeometry args={[50, 50]} />
          <meshBasicMaterial color="#000000" />
        </mesh>
      </Canvas>
    </div>
  )
}
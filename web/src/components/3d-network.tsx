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
          roughness={0.3}
          metalness={0.6}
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
    // Create noisy path with multiple points
    const points = []
    const segments = 8 // More segments for smoother noise
    const startPoint = new THREE.Vector3(...from)
    const endPoint = new THREE.Vector3(...to)
    
    // Calculate midpoint and perpendicular direction for noise
    const midPoint = new THREE.Vector3().addVectors(startPoint, endPoint).multiplyScalar(0.5)
    const direction = new THREE.Vector3().subVectors(endPoint, startPoint).normalize()
    const perpendicular = new THREE.Vector3(0, 0, 1).cross(direction).normalize()
    
    // Generate points along the path with noise
    for (let i = 0; i <= segments; i++) {
      const t = i / segments
      const basePoint = new THREE.Vector3().lerpVectors(startPoint, endPoint, t)
      
      // Add noise that's stronger in the middle, weaker at endpoints
      const noiseStrength = Math.sin(t * Math.PI) * 0.1 // Max 0.1 units deviation (reduced from 0.3)
      const noiseOffset = (
        Math.sin(t * Math.PI * 4 + from[0] * 10) * 0.5 + 
        Math.cos(t * Math.PI * 3 + from[1] * 10) * 0.5
      ) * noiseStrength
      
      // Apply noise in perpendicular direction with some Z variation
      const noiseVector = perpendicular.clone().multiplyScalar(noiseOffset)
      noiseVector.z += Math.sin(t * Math.PI * 2 + from[2] * 5) * noiseStrength * 0.3
      
      const noisyPoint = basePoint.add(noiseVector)
      points.push(noisyPoint)
    }
    
    const geometry = new THREE.BufferGeometry().setFromPoints(points)
    
    // Create gradient effect by varying opacity along the line
    const colors: number[] = []
    points.forEach((point, i) => {
      const intensity = 0.4 + (i / points.length) * 0.6 // Fade from 40% to 100%
      colors.push(0.024, 0.714, 0.831, intensity) // RGBA
    })
    
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4))
    
    // Deterministic width variation based on line coordinates
    const randomWidth = 0.5 + ((from[0] + from[1] + from[2] + to[0] + to[1] + to[2]) % 100) / 100 * 2.5 // Width between 0.5 and 3
    
    const material = new THREE.LineBasicMaterial({
      color: "#06B6D4",
      opacity: opacity * 1.5,
      transparent: true,
      linewidth: randomWidth,
      vertexColors: true
    })
    
    return new THREE.Line(geometry, material)
  }, [from, to, opacity])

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
        
        {/* Enhanced lighting for better shading */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={0.8}
          color="#ffffff"
          castShadow
        />
        <pointLight
          position={[10 + mousePosition.x * 5, 10 + mousePosition.y * 5, 10]}
          intensity={1.2}
          color="#8B5CF6"
        />
        <pointLight
          position={[-10 + mousePosition.x * 3, -10 + mousePosition.y * 3, -10]}
          intensity={0.8}
          color="#06B6D4"
        />
        <spotLight
          position={[mousePosition.x * 8, 10 + mousePosition.y * 5, 0]}
          angle={0.5}
          penumbra={1}
          intensity={0.7 + Math.abs(mousePosition.x) * 0.3}
          color="#EC4899"
        />
        <pointLight
          position={[0, 0, 8]}
          intensity={0.4}
          color="#ffffff"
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
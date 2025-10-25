'use client'

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      {/* 3D Net Design - Advanced Patterns */}
      <div className="absolute inset-0">
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="netGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6"/>
              <stop offset="33%" stopColor="#06B6D4"/>
              <stop offset="66%" stopColor="#10B981"/>
              <stop offset="100%" stopColor="#EC4899"/>
            </linearGradient>
            <radialGradient id="nodeGradient">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8"/>
              <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.6"/>
              <stop offset="100%" stopColor="#EC4899" stopOpacity="0.3"/>
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <filter id="softGlow">
              <feGaussianBlur stdDeviation="2"/>
            </filter>
          </defs>
          
          {/* Background mesh grid */}
          <g opacity="0.3">
            {/* Hexagonal pattern base */}
            {[...Array(15)].map((_, i) => (
              <g key={`hex-row-${i}`}>
                {[...Array(20)].map((_, j) => {
                  const x = j * 5.26;
                  const y = i * 8.66 + (j % 2) * 4.33;
                  return (
                    <polygon
                      key={`hex-${i}-${j}`}
                      points={`${x},${y} ${x + 2.63},${y + 4.33} ${x + 2.63},${y + 8.66} ${x},${y + 12.99} ${x - 2.63},${y + 8.66} ${x - 2.63},${y + 4.33}`}
                      fill="none"
                      stroke="url(#netGradient)"
                      strokeWidth="0.5"
                      className="animate-pulse"
                      style={{ animationDelay: `${(i + j) * 0.05}s` }}
                    />
                  );
                })}
              </g>
            ))}
          </g>
          
          {/* Primary grid structure */}
          <g className="animate-pulse" style={{ animationDuration: '6s' }}>
            {/* Perspective horizontal lines */}
            {[...Array(8)].map((_, i) => (
              <g key={`persp-h-${i}`}>
                <line
                  x1="10%"
                  y1={`${i * 12.5 + 6.25}%`}
                  x2="90%"
                  y2={`${i * 12.5 + 6.25}%`}
                  stroke="url(#netGradient)"
                  strokeWidth="3"
                  opacity="0.7"
                  className="animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
                <line
                  x1="15%"
                  y1={`${i * 12.5 + 8.75}%`}
                  x2="85%"
                  y2={`${i * 12.5 + 8.75}%`}
                  stroke="url(#netGradient)"
                  strokeWidth="1"
                  opacity="0.4"
                />
              </g>
            ))}
            
            {/* Perspective vertical lines */}
            {[...Array(8)].map((_, i) => (
              <g key={`persp-v-${i}`}>
                <line
                  x1={`${i * 12.5 + 6.25}%`}
                  y1="10%"
                  x2={`${i * 12.5 + 6.25}%`}
                  y2="90%"
                  stroke="url(#netGradient)"
                  strokeWidth="3"
                  opacity="0.7"
                  className="animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
                <line
                  x1={`${i * 12.5 + 8.75}%`}
                  y1="15%"
                  x2={`${i * 12.5 + 8.75}%`}
                  y2="85%"
                  stroke="url(#netGradient)"
                  strokeWidth="1"
                  opacity="0.4"
                />
              </g>
            ))}
          </g>
          
          {/* Dynamic triangular mesh */}
          <g opacity="0.5">
            {[...Array(25)].map((_, i) => {
              const centerX = (i * 7.3) % 100;
              const centerY = (i * 11.1) % 100;
              const size = 8 + (i % 4) * 2;
              const rotation = (i * 23.5) % 360;
              return (
                <g key={`triangle-${i}`} transform={`rotate(${rotation} ${centerX}% ${centerY}%)`}>
                  <polygon
                    points={`${centerX},${centerY - size} ${centerX - size * 0.866},${centerY + size * 0.5} ${centerX + size * 0.866},${centerY + size * 0.5}`}
                    fill="none"
                    stroke="url(#netGradient)"
                    strokeWidth="1.5"
                    className="animate-pulse"
                    style={{ animationDelay: `${i * 0.08}s` }}
                  />
                </g>
              );
            })}
          </g>
          
          {/* Curved connection paths */}
          <g opacity="0.6">
            {[...Array(15)].map((_, i) => {
              const startX = (i * 13.7) % 100;
              const startY = (i * 9.1) % 100;
              const endX = ((i * 13.7) + 47) % 100;
              const endY = ((i * 9.1) + 31) % 100;
              const controlX = (startX + endX) / 2 + 10;
              const controlY = (startY + endY) / 2 - 10;
              return (
                <path
                  key={`curve-${i}`}
                  d={`M ${startX}% ${startY}% Q ${controlX}% ${controlY}% ${endX}% ${endY}%`}
                  fill="none"
                  stroke="url(#netGradient)"
                  strokeWidth="2"
                  opacity="0.5"
                  className="animate-pulse"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              );
            })}
          </g>
          
          {/* Radial burst patterns */}
          {[...Array(6)].map((_, i) => {
            const centerX = (i * 16.67) + 8.33;
            const centerY = (i * 23.8) + 11.9;
            return (
              <g key={`radial-${i}`} opacity="0.4">
                {[...Array(12)].map((_, j) => {
                  const angle = (j * 30) * Math.PI / 180;
                  const endX = centerX + Math.cos(angle) * 15;
                  const endY = centerY + Math.sin(angle) * 15;
                  return (
                    <line
                      key={`ray-${i}-${j}`}
                      x1={`${centerX}%`}
                      y1={`${centerY}%`}
                      x2={`${endX}%`}
                      y2={`${endY}%`}
                      stroke="url(#netGradient)"
                      strokeWidth="1"
                      opacity="0.6"
                      className="animate-pulse"
                      style={{ animationDelay: `${(i * 0.3) + (j * 0.05)}s` }}
                    />
                  );
                })}
              </g>
            );
          })}
          
          {/* True diamond pattern network */}
          <g>
            {/* Generate mathematically correct diamond */}
            {(() => {
              const nodes = [];
              const centerX = 50;
              const centerY = 50;
              const layers = 5;
              const maxRadius = 30; // Maximum diamond radius
              let nodeIndex = 0;
              
              // Create diamond using mathematical diamond coordinates
              for (let layer = 0; layer < layers; layer++) {
                const nodesInLayer = layer === 0 ? 1 : layer * 4;
                const layerRadius = (layer / (layers - 1)) * maxRadius;
                
                for (let i = 0; i < nodesInLayer; i++) {
                  let x, y;
                  
                  if (layer === 0) {
                    // Center node
                    x = centerX;
                    y = centerY;
                  } else {
                    // Calculate position on diamond perimeter
                    // Diamond has 4 sides: top, right, bottom, left
                    const side = Math.floor(i / layer);
                    const positionOnSide = i % layer;
                    const sideProgress = positionOnSide / layer;
                    
                    // Diamond vertices (top, right, bottom, left)
                    const topX = centerX;
                    const topY = centerY - layerRadius;
                    const rightX = centerX + layerRadius;
                    const rightY = centerY;
                    const bottomX = centerX;
                    const bottomY = centerY + layerRadius;
                    const leftX = centerX - layerRadius;
                    const leftY = centerY;
                    
                    // Interpolate between vertices
                    switch (side) {
                      case 0: // Top side (top-right)
                        x = topX + (rightX - topX) * sideProgress;
                        y = topY + (rightY - topY) * sideProgress;
                        break;
                      case 1: // Right side (right-bottom)
                        x = rightX + (bottomX - rightX) * sideProgress;
                        y = rightY + (bottomY - rightY) * sideProgress;
                        break;
                      case 2: // Bottom side (bottom-left)
                        x = bottomX + (leftX - bottomX) * sideProgress;
                        y = bottomY + (leftY - bottomY) * sideProgress;
                        break;
                      case 3: // Left side (left-top)
                        x = leftX + (topX - leftX) * sideProgress;
                        y = leftY + (topY - leftY) * sideProgress;
                        break;
                    }
                  }
                  
                  nodes.push({
                    id: nodeIndex++,
                    x: Math.max(5, Math.min(95, x)),
                    y: Math.max(5, Math.min(95, y)),
                    layer: layer,
                    size: layer === 0 ? 2.5 : 2.2 - (layer * 0.2)
                  });
                }
              }
              
              return nodes.map((node, i) => (
                <g key={`diamond-node-${i}`}>
                  {/* Diamond structure connections */}
                  {nodes.map((targetNode, j) => {
                    if (j <= i) return null;
                    
                    const distance = Math.sqrt(
                      Math.pow(targetNode.x - node.x, 2) + 
                      Math.pow(targetNode.y - node.y, 2)
                    );
                    
                    // Connect based on diamond hierarchy
                    const shouldConnect = 
                      (node.layer === 0 && targetNode.layer === 1) || // Center to first layer
                      (node.layer === targetNode.layer - 1 && distance < 25) || // To next layer
                      (node.layer === targetNode.layer && distance < 15 && node.layer === 1); // First layer internal connections
                    
                    if (shouldConnect) {
                      return (
                        <line
                          key={`diamond-conn-${i}-${j}`}
                          x1={`${node.x}%`}
                          y1={`${node.y}%`}
                          x2={`${targetNode.x}%`}
                          y2={`${targetNode.y}%`}
                          stroke="url(#netGradient)"
                          strokeWidth={node.layer === 0 ? "1.5" : "0.8"}
                          opacity={node.layer === 0 ? 0.8 : 0.5}
                          className="animate-pulse"
                          style={{ animationDelay: `${i * 0.12}s` }}
                        />
                      );
                    }
                    return null;
                  })}
                  
                  {/* Diamond node */}
                  <circle
                    cx={`${node.x}%`}
                    cy={`${node.y}%`}
                    r={node.size * 1.3}
                    fill="url(#nodeGradient)"
                    opacity="0.25"
                    filter="url(#softGlow)"
                  />
                  <circle
                    cx={`${node.x}%`}
                    cy={`${node.y}%`}
                    r={node.size}
                    fill="url(#netGradient)"
                    opacity={node.layer === 0 ? 1 : 0.8}
                    filter="url(#glow)"
                    className="animate-pulse"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                </g>
              ));
            })()}
          </g>
        </svg>
      </div>
      
      {/* Animated floating orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-purple-500/20 rounded-full filter blur-2xl animate-pulse"></div>
        <div className="absolute top-40 right-32 w-40 h-40 bg-cyan-500/20 rounded-full filter blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-1/3 w-36 h-36 bg-pink-500/20 rounded-full filter blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="relative z-10 flex items-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Available for New Projects
            </div>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Digital
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Excellence</span>
            <br />
            Redefined
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            We craft immersive digital experiences that push the boundaries of web development. 
            From stunning 3D visualizations to performant applications, we transform your vision into reality.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link href="/contact">
              <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105">
                Start Your Project
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 bg-transparent">
                Explore Our Work
              </Button>
            </Link>
          </motion.div>
          
          {/* Floating elements */}
          <motion.div
            className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl opacity-20 blur-xl"
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-40 right-20 w-32 h-32 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full opacity-20 blur-xl"
            animate={{ 
              x: [0, 30, 0],
              y: [0, -30, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </div>
    </section>
  )
}
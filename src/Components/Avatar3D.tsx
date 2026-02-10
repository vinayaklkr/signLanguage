import React, { useEffect, useRef, memo } from 'react'
import * as THREE from 'three'
interface Avatar3DProps {
  isSpeaking: boolean
  text?: string | null
}
export function Avatar3D({ isSpeaking, text }: Avatar3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const avatarRef = useRef<THREE.Group | null>(null)
  const textRef = useRef<THREE.Sprite | null>(null)
  const frameIdRef = useRef<number>(0)
  useEffect(() => {
    if (!containerRef.current) return
    // Setup Scene
    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#f8fafc') // Slate-50
    sceneRef.current = scene
    // Setup Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    )
    camera.position.set(0, 1.5, 4)
    cameraRef.current = camera
    // Setup Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    })
    renderer.setSize(
      containerRef.current.clientWidth,
      containerRef.current.clientHeight,
    )
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.shadowMap.enabled = true
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(2, 4, 3)
    directionalLight.castShadow = true
    scene.add(directionalLight)
    // Avatar Group
    const avatarGroup = new THREE.Group()
    avatarRef.current = avatarGroup
    scene.add(avatarGroup)
    // Materials
    const skinMaterial = new THREE.MeshStandardMaterial({
      color: '#ffdbac',
      roughness: 0.3,
    })
    const shirtMaterial = new THREE.MeshStandardMaterial({
      color: '#4f46e5',
      roughness: 0.5,
    }) // Indigo-600
    const pantsMaterial = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      roughness: 0.7,
    }) // Slate-800
    // Head
    const headGeometry = new THREE.SphereGeometry(0.35, 32, 32)
    const head = new THREE.Mesh(headGeometry, skinMaterial)
    head.position.y = 1.7
    head.castShadow = true
    avatarGroup.add(head)
    // Body (Torso)
    const bodyGeometry = new THREE.CylinderGeometry(0.35, 0.3, 0.8, 32)
    const body = new THREE.Mesh(bodyGeometry, shirtMaterial)
    body.position.y = 1.0
    body.castShadow = true
    avatarGroup.add(body)
    // Arms (Simple cylinders for now)
    const armGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.7, 16)
    // Left Arm
    const leftArm = new THREE.Mesh(armGeometry, shirtMaterial)
    leftArm.position.set(-0.5, 1.1, 0)
    leftArm.rotation.z = Math.PI / 8
    leftArm.name = 'leftArm'
    avatarGroup.add(leftArm)
    // Right Arm
    const rightArm = new THREE.Mesh(armGeometry, shirtMaterial)
    rightArm.position.set(0.5, 1.1, 0)
    rightArm.rotation.z = -Math.PI / 8
    rightArm.name = 'rightArm'
    avatarGroup.add(rightArm)
    // Legs
    const legGeometry = new THREE.CylinderGeometry(0.12, 0.1, 0.9, 16)
    // Left Leg
    const leftLeg = new THREE.Mesh(legGeometry, pantsMaterial)
    leftLeg.position.set(-0.2, 0.15, 0)
    leftLeg.castShadow = true
    avatarGroup.add(leftLeg)
    // Right Leg
    const rightLeg = new THREE.Mesh(legGeometry, pantsMaterial)
    rightLeg.position.set(0.2, 0.15, 0)
    rightLeg.castShadow = true
    avatarGroup.add(rightLeg)
    // Create text sprite if text is provided
    if (text && text.trim()) {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      if (ctx) {
        canvas.width = 512
        canvas.height = 128
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.fillStyle = 'white'
        ctx.font = 'bold 24px Arial'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(text, canvas.width / 2, canvas.height / 2)

        const texture = new THREE.CanvasTexture(canvas)
        const spriteMaterial = new THREE.SpriteMaterial({ map: texture })
        const sprite = new THREE.Sprite(spriteMaterial)
        sprite.position.set(0, 2.5, 0)
        sprite.scale.set(2, 0.5, 1)
        scene.add(sprite)
        textRef.current = sprite
      }
    } else if (textRef.current) {
      scene.remove(textRef.current)
      textRef.current = null
    }

    // Animation Loop
    const animate = (time: number) => {
      frameIdRef.current = requestAnimationFrame(animate)
      if (avatarRef.current) {
        // Idle animation
        const t = time * 0.001
        avatarRef.current.position.y = Math.sin(t * 2) * 0.02 - 0.5 // Bobbing
        const leftArm = avatarRef.current.getObjectByName('leftArm')
        const rightArm = avatarRef.current.getObjectByName('rightArm')
        if (isSpeaking && leftArm && rightArm) {
          // Active "signing" animation
          leftArm.rotation.x = Math.sin(t * 8) * 0.5 + 0.5
          leftArm.rotation.z = Math.cos(t * 6) * 0.3 + 0.5
          rightArm.rotation.x = Math.cos(t * 7) * 0.5 + 0.5
          rightArm.rotation.z = Math.sin(t * 5) * 0.3 - 0.5
        } else if (leftArm && rightArm) {
          // Return to idle
          leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, 0, 0.1)
          leftArm.rotation.z = THREE.MathUtils.lerp(
            leftArm.rotation.z,
            Math.PI / 8,
            0.1,
          )
          rightArm.rotation.x = THREE.MathUtils.lerp(
            rightArm.rotation.x,
            0,
            0.1,
          )
          rightArm.rotation.z = THREE.MathUtils.lerp(
            rightArm.rotation.z,
            -Math.PI / 8,
            0.1,
          )
        }
      }
      renderer.render(scene, camera)
    }
    animate(0)
    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current)
        return
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      cameraRef.current.aspect = width / height
      cameraRef.current.updateProjectionMatrix()
      rendererRef.current.setSize(width, height)
    }
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(frameIdRef.current)
      if (containerRef.current && rendererRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement)
      }
      // Cleanup geometries/materials if needed for strict memory management
    }
  }, [isSpeaking])
  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[300px] bg-slate-50 rounded-2xl overflow-hidden shadow-inner"
      aria-label="3D Avatar display"
    />
  )
}




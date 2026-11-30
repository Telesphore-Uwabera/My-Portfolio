import { useEffect, useRef, useState } from 'react'
import type { MotionValue } from 'framer-motion'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

type Props = {
  progress: MotionValue<number>
  enabled: boolean
}

export default function Mark3D({ progress, enabled }: Props) {
  const wrap = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const host = wrap.current
    if (!host) return

    const probe = document.createElement('canvas')
    const gl = probe.getContext('webgl2') || probe.getContext('webgl')
    if (!gl) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        failIfMajorPerformanceCaveat: false,
      })
    } catch {
      return
    }
    if (!renderer.getContext()) {
      renderer.dispose()
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50)
    camera.position.set(0, 0, 6.2)

    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

    const material = new THREE.MeshPhysicalMaterial({
      color: 0xd5ecff,
      metalness: 1,
      roughness: 0.18,
      clearcoat: 0.45,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.35,
    })
    const geometries: THREE.BufferGeometry[] = []
    const bar = (w: number, h: number, d: number, x: number, y: number, parent: THREE.Object3D) => {
      const geometry = new RoundedBoxGeometry(w, h, d, 3, 0.06)
      geometries.push(geometry)
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(x, y, 0)
      parent.add(mesh)
    }

    const group = new THREE.Group()
    const u = new THREE.Group()
    bar(0.3, 1.05, 0.42, -0.48, 0.32, u)
    bar(0.3, 1.05, 0.42, 0.48, 0.32, u)
    const bowlGeo = new THREE.TorusGeometry(0.48, 0.15, 24, 48, Math.PI)
    geometries.push(bowlGeo)
    const bowl = new THREE.Mesh(bowlGeo, material)
    bowl.rotation.z = Math.PI
    bowl.position.set(0, -0.2, 0)
    u.add(bowl)
    u.position.x = -0.7

    const t = new THREE.Group()
    bar(0.3, 1.5, 0.42, 0, -0.02, t)
    bar(1.12, 0.3, 0.42, 0, 0.66, t)
    t.position.x = 0.82
    group.add(u, t)
    scene.add(group)

    const key = new THREE.DirectionalLight(0xffffff, 2.4)
    key.position.set(3.5, 4.5, 6)
    const rim = new THREE.DirectionalLight(0x17c1fe, 3.2)
    rim.position.set(-5, -1.5, -2)
    const fill = new THREE.DirectionalLight(0x8eb6ff, 1.4)
    fill.position.set(-2, 3, 4)
    scene.add(key, rim, fill)

    const drag = { x: 0, y: 0 }
    const user = { x: 0, y: 0 }
    const tilt = { x: 0, y: 0 }
    let dragging = false
    let lx = 0
    let ly = 0
    let raf = 0
    let visible = true
    let dead = false
    let announced = false

    const resize = () => {
      const w = host.clientWidth || 1
      const h = host.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting)
      },
      { threshold: 0.05 },
    )
    io.observe(host)

    const onPointerMove = (e: PointerEvent) => {
      if (dragging) {
        drag.y += (e.clientX - lx) * 0.012
        drag.x += (e.clientY - ly) * 0.01
        lx = e.clientX
        ly = e.clientY
        return
      }
      tilt.y = (e.clientX / window.innerWidth - 0.5) * 0.35
      tilt.x = (e.clientY / window.innerHeight - 0.5) * 0.22
    }
    const onPointerDown = (e: PointerEvent) => {
      dragging = true
      lx = e.clientX
      ly = e.clientY
      host.setPointerCapture(e.pointerId)
    }
    const onPointerUp = () => {
      dragging = false
    }
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement !== host) return
      if (e.key === 'ArrowLeft') {
        user.y -= 0.28
        e.preventDefault()
      } else if (e.key === 'ArrowRight') {
        user.y += 0.28
        e.preventDefault()
      } else if (e.key === 'ArrowUp') {
        user.x -= 0.18
        e.preventDefault()
      } else if (e.key === 'ArrowDown') {
        user.x += 0.18
        e.preventDefault()
      } else if (e.key === 'Enter') {
        user.x = 0
        user.y = 0
        drag.x = 0
        drag.y = 0
        e.preventDefault()
      }
    }

    host.addEventListener('pointerdown', onPointerDown)
    host.addEventListener('pointermove', onPointerMove)
    host.addEventListener('pointerup', onPointerUp)
    host.addEventListener('pointercancel', onPointerUp)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('keydown', onKey)

    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (dead || !visible) return
      const p = progress.get()
      if (!dragging) {
        drag.x *= 0.9
        drag.y *= 0.9
      }
      const targetY = -0.35 + p * Math.PI * 0.85 + user.y + drag.y + tilt.y
      const targetX = 0.12 + Math.sin(p * Math.PI) * 0.22 + user.x + drag.x + tilt.x
      group.rotation.y += (targetY - group.rotation.y) * 0.12
      group.rotation.x += (targetX - group.rotation.x) * 0.12
      renderer.render(scene, camera)
      if (!announced) {
        announced = true
        setReady(true)
      }
    }
    raf = requestAnimationFrame(tick)

    return () => {
      dead = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointerdown', onPointerDown)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerup', onPointerUp)
      host.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('keydown', onKey)
      geometries.forEach((geometry) => geometry.dispose())
      material.dispose()
      scene.environment?.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [enabled, progress])

  return (
    <div
      ref={wrap}
      className="mark3d"
      tabIndex={enabled ? 0 : -1}
      role="img"
      aria-label="Rotate the 3D mark. Drag or use the arrow keys. Press Enter to reset."
    >
      <div className={`mark3d-fallback ${ready ? 'is-hidden' : ''}`} />
    </div>
  )
}

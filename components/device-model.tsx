"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play, RotateCcw, RotateCw, Undo2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { asset } from "@/lib/site"

type Api = { turn: (deg: number) => void; reset: () => void; setSpin: (on: boolean) => void }

/**
 * The 3D-printed NaturOS shell, loaded from /models/naturos-device.stl.
 * three.js is only fetched once the viewer scrolls near the screen, so the page stays light.
 * Spinning stops for people who ask for reduced motion, and can always be paused.
 */
export function DeviceModel({ src = asset("/models/naturos-device.stl") }: { src?: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const api = useRef<Api | null>(null)
  const [state, setState] = useState<"waiting" | "loading" | "ready" | "error">("waiting")
  const [spin, setSpin] = useState(true)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setSpin(false)
  }, [])

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    let cleanup: (() => void) | undefined
    let cancelled = false

    const start = async () => {
      setState("loading")
      try {
        const THREE = await import("three")
        const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js")
        const { STLLoader } = await import("three/examples/jsm/loaders/STLLoader.js")
        if (cancelled) return

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.domElement.style.cssText = "width:100%;height:100%;display:block;touch-action:none"
        renderer.domElement.setAttribute("aria-hidden", "true")
        el.appendChild(renderer.domElement)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
        // far enough that the whole 3-unit-tall model fits a square view with a margin
        const home = new THREE.Vector3(3.4, 1.6, 6)
        camera.position.copy(home)

        scene.add(new THREE.HemisphereLight(0xfffbea, 0x9aa88c, 1.7))
        const fill = new THREE.DirectionalLight(0xfff6e0, 0.8)
        fill.position.set(0, -4, 2)
        scene.add(fill)
        const key = new THREE.DirectionalLight(0xffffff, 2.2)
        key.position.set(3, 5, 4)
        scene.add(key)
        const rim = new THREE.DirectionalLight(0xd9f0c8, 1.0)
        rim.position.set(-4, 2, -3)
        scene.add(rim)

        const geometry = new STLLoader().parse(await (await fetch(src)).arrayBuffer())
        if (cancelled) return
        // STLs are Z-up; three.js is Y-up. Centre the model and fit it into a 3-unit box.
        geometry.rotateX(-Math.PI / 2)
        geometry.computeBoundingBox()
        const box = geometry.boundingBox!
        const c = box.getCenter(new THREE.Vector3())
        geometry.translate(-c.x, -c.y, -c.z)
        const s = 3 / Math.max(...box.getSize(new THREE.Vector3()).toArray())
        geometry.scale(s, s, s)
        geometry.computeVertexNormals()

        const mesh = new THREE.Mesh(
          geometry,
          new THREE.MeshStandardMaterial({ color: 0xece3cc, roughness: 0.62, metalness: 0.02 }),
        )
        scene.add(mesh)

        const controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true
        controls.enablePan = false
        controls.minDistance = 2.5
        controls.maxDistance = 12
        controls.autoRotateSpeed = 1.4

        const resize = () => {
          const w = el.clientWidth
          const h = el.clientHeight
          renderer.setSize(w, h, false)
          camera.aspect = w / h
          camera.updateProjectionMatrix()
        }
        const ro = new ResizeObserver(resize)
        ro.observe(el)
        resize()

        // Only draw while the viewer is on screen.
        let visible = true
        const vis = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
        vis.observe(el)
        let raf = 0
        const tick = () => {
          raf = requestAnimationFrame(tick)
          if (!visible) return
          controls.update()
          renderer.render(scene, camera)
        }
        tick()

        api.current = {
          turn: (deg) => {
            const offset = camera.position.clone().sub(controls.target)
            offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), (deg * Math.PI) / 180)
            camera.position.copy(controls.target).add(offset)
          },
          reset: () => {
            camera.position.copy(home)
            controls.target.set(0, 0, 0)
          },
          setSpin: (on) => (controls.autoRotate = on),
        }
        setState("ready")

        cleanup = () => {
          cancelAnimationFrame(raf)
          ro.disconnect()
          vis.disconnect()
          controls.dispose()
          geometry.dispose()
          mesh.material.dispose()
          renderer.dispose()
          renderer.domElement.remove()
          api.current = null
        }
      } catch (err) {
        console.error("3D model failed to load", err)
        if (!cancelled) setState("error")
      }
    }

    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          near.disconnect()
          start()
        }
      },
      { rootMargin: "300px" },
    )
    near.observe(el)
    return () => {
      cancelled = true
      near.disconnect()
      cleanup?.()
    }
  }, [src])

  useEffect(() => {
    api.current?.setSpin(spin)
  }, [spin, state])

  return (
    <div>
      <div
        role="img"
        aria-label="3D model of the NaturOS enclosure: a rounded, upright box with a window for the screen and five horizontal slots on the front, and two flat, pointed probes underneath that go into the soil."
        className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-[radial-gradient(70%_60%_at_50%_40%,hsl(var(--card)),hsl(var(--muted)))]"
      >
        <div ref={wrap} className="absolute inset-0 cursor-grab active:cursor-grabbing" />
        {state !== "ready" && (
          <p className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-muted-foreground">
            {state === "error" ? "The 3D model couldn't be shown in this browser." : "Loading the 3D model…"}
          </p>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="3D model controls">
        <Button type="button" size="sm" variant="outline" onClick={() => setSpin((v) => !v)} disabled={state !== "ready"}>
          {spin ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          {spin ? "Pause rotation" : "Rotate"}
        </Button>
        <Button type="button" size="icon" variant="outline" className="h-9 w-9" aria-label="Turn left" onClick={() => api.current?.turn(-30)} disabled={state !== "ready"}>
          <RotateCcw aria-hidden="true" />
        </Button>
        <Button type="button" size="icon" variant="outline" className="h-9 w-9" aria-label="Turn right" onClick={() => api.current?.turn(30)} disabled={state !== "ready"}>
          <RotateCw aria-hidden="true" />
        </Button>
        <Button type="button" size="icon" variant="outline" className="h-9 w-9" aria-label="Reset view" onClick={() => api.current?.reset()} disabled={state !== "ready"}>
          <Undo2 aria-hidden="true" />
        </Button>
        <span className="ml-auto text-xs text-muted-foreground">Drag to turn · scroll or pinch to zoom</span>
      </div>
    </div>
  )
}

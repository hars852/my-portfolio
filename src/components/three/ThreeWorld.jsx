import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import gsap from 'gsap'
import { doorsData } from '../../data/portfolioData'

function createSketchFloorTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#dec6a4'
  ctx.fillRect(0, 0, 512, 512)

  const tones = ['#dec6a4', '#d4b891', '#e6d2b5', '#cbb089']
  const step = 64

  for (let y = -64; y < 576; y += step) {
    for (let x = -64; x < 576; x += step) {
      const idx = Math.abs(Math.floor(x / step) * 3 + Math.floor(y / step) * 5) % tones.length
      ctx.save()
      ctx.translate(x + step / 2, y + step / 2)
      ctx.rotate(((Math.floor(x / step) + Math.floor(y / step)) % 2 === 0 ? 1 : -1) * (Math.PI / 4))
      ctx.fillStyle = tones[idx]
      ctx.fillRect(-step * 0.65, -step * 0.28, step * 1.3, step * 0.56)

      // Hand-drawn ink outline & pencil grain
      ctx.strokeStyle = 'rgba(43, 33, 24, 0.55)'
      ctx.lineWidth = 2
      ctx.strokeRect(-step * 0.65, -step * 0.28, step * 1.3, step * 0.56)

      ctx.strokeStyle = 'rgba(61, 44, 30, 0.2)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(-step * 0.5, -4)
      ctx.lineTo(step * 0.45, -2)
      ctx.moveTo(-step * 0.4, 8)
      ctx.lineTo(step * 0.5, 6)
      ctx.stroke()
      ctx.restore()
    }
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(5, 16)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createWatercolorWallTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#f5ecd9'
  ctx.fillRect(0, 0, 512, 512)

  // Soft watercolor washes
  for (let i = 0; i < 18; i++) {
    const x = (i * 97) % 512
    const y = (i * 151) % 512
    const r = 65 + (i % 4) * 35
    const grad = ctx.createRadialGradient(x, y, 8, x, y, r)
    grad.addColorStop(0, i % 2 === 0 ? 'rgba(217, 195, 160, 0.22)' : 'rgba(235, 221, 194, 0.25)')
    grad.addColorStop(1, 'rgba(245, 236, 217, 0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 512, 512)
  }

  // Subtle ink cross-hatching lines
  ctx.strokeStyle = 'rgba(61, 44, 30, 0.08)'
  ctx.lineWidth = 1
  for (let i = 0; i < 60; i++) {
    const x = (i * 43) % 512
    const y = (i * 71) % 512
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + 28, y + 18)
    ctx.stroke()
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 2)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createDoorPanelTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 512
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#c89560'
  ctx.fillRect(0, 0, 256, 512)

  // Subtle wood grain & ink lines
  ctx.strokeStyle = 'rgba(61, 40, 22, 0.24)'
  ctx.lineWidth = 2
  for (let x = 14; x < 256; x += 22) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.bezierCurveTo(x + 6, 170, x - 6, 340, x, 512)
    ctx.stroke()
  }

  // Carved upper & lower panels with ink borders
  ctx.strokeStyle = '#3b2616'
  ctx.lineWidth = 5
  ctx.strokeRect(4, 4, 248, 504)

  ctx.fillStyle = '#b5804b'
  ctx.fillRect(32, 38, 192, 185)
  ctx.strokeRect(32, 38, 192, 185)

  ctx.fillRect(32, 265, 192, 205)
  ctx.strokeRect(32, 265, 192, 205)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createClickHintTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, 256, 128)

  ctx.fillStyle = '#2b2118'
  ctx.font = 'italic bold 28px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText('Click door', 128, 44)
  ctx.fillText('to open!', 128, 78)

  // Curved hand-drawn arrow pointing left toward door
  ctx.strokeStyle = '#2b2118'
  ctx.lineWidth = 3.5
  ctx.beginPath()
  ctx.moveTo(140, 96)
  ctx.quadraticCurveTo(86, 114, 34, 96)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(46, 86)
  ctx.lineTo(30, 96)
  ctx.lineTo(46, 108)
  ctx.stroke()

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createRetroCrtTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 384
  canvas.height = 288
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#091910'
  ctx.fillRect(0, 0, 384, 288)

  ctx.fillStyle = '#22c55e'
  ctx.font = 'bold 15px "Courier New", monospace'
  const lines = [
    'C:\\HARSH\\PORTFOLIO> INIT 1995',
    'LOADING MERN_STACK.SYS ... OK',
    'const dev = {',
    '  name: "Harsh Prajapati",',
    '  role: "Frontend & MERN",',
    '  crm: ["Native", "Temu"],',
    '  ai: true',
    '};',
    'STATUS: READY_',
  ]
  lines.forEach((line, idx) => {
    ctx.fillText(line, 18, 34 + idx * 27)
  })

  // CRT scanlines
  ctx.fillStyle = 'rgba(0, 0, 0, 0.22)'
  for (let y = 0; y < 288; y += 4) {
    ctx.fillRect(0, y, 384, 1)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createPortalSignTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 140
  const ctx = canvas.getContext('2d')

  ctx.clearRect(0, 0, 768, 140)
  ctx.fillStyle = 'rgba(248, 238, 218, 0.92)'
  ctx.beginPath()
  ctx.roundRect(12, 12, 744, 116, 16)
  ctx.fill()

  ctx.strokeStyle = '#2b2118'
  ctx.lineWidth = 4
  ctx.stroke()

  ctx.fillStyle = '#2b2118'
  ctx.font = 'italic bold 36px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText('↳ PORTAL TO INTERACTIVE WORLD ↲', 384, 82)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createArtPrintTexture(seed) {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 320
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#f8f1e3'
  ctx.fillRect(0, 0, 256, 320)

  const px = 26
  const py = 30
  const pw = 204
  const ph = 260

  const palettes = [
    ['#ede3cf', '#c99364', '#5b4331', '#7d9276'],
    ['#e7dec9', '#b87c54', '#3f2e21', '#8899a6'],
    ['#efe7d6', '#9caf88', '#46543d', '#c79c6d'],
    ['#eae0cc', '#a98264', '#3d3026', '#7b8d93'],
  ]
  const pal = palettes[seed % palettes.length]

  ctx.fillStyle = pal[0]
  ctx.fillRect(px, py, pw, ph)

  // Watercolor sun & hills
  ctx.fillStyle = pal[1]
  ctx.beginPath()
  ctx.arc(px + 135, py + 72, 34, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = pal[2]
  ctx.beginPath()
  ctx.moveTo(px, py + ph)
  ctx.lineTo(px + 68, py + 132)
  ctx.lineTo(px + 142, py + 178)
  ctx.lineTo(px + pw, py + 118)
  ctx.lineTo(px + pw, py + ph)
  ctx.closePath()
  ctx.fill()

  // Ink cross-hatch border
  ctx.strokeStyle = '#2b2118'
  ctx.lineWidth = 3
  ctx.strokeRect(px, py, pw, ph)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createDoorPlaqueTexture(door) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 176
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#f8efe0'
  ctx.beginPath()
  ctx.roundRect(8, 8, 496, 160, 12)
  ctx.fill()

  ctx.strokeStyle = '#2b2118'
  ctx.lineWidth = 4
  ctx.stroke()

  ctx.fillStyle = '#7c4a2d'
  ctx.font = 'bold 24px "Courier New", monospace'
  ctx.fillText(`DOOR ${door.number} · ${door.subtitle.toUpperCase()}`, 30, 56)

  ctx.fillStyle = '#2b2118'
  ctx.font = 'bold 44px Georgia, serif'
  ctx.fillText(door.title, 30, 112)

  ctx.fillStyle = '#5c4636'
  ctx.font = '20px Georgia, serif'
  ctx.fillText(door.tagline, 30, 148)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

export default function ThreeWorld({
  phase,
  corridorProgress,
  hoveredDoorId,
  openingDoorId,
  enteringWorld,
  onHoverDoor,
  onSelectDoor,
  onEnterWorld,
  onWebGLUnsupported,
}) {
  const containerRef = useRef(null)
  const stateRef = useRef({
    phase,
    corridorProgress,
    hoveredDoorId,
    openingDoorId,
    enteringWorld,
  })
  const callbacksRef = useRef({
    onHoverDoor,
    onSelectDoor,
    onEnterWorld,
    onWebGLUnsupported,
  })

  useEffect(() => {
    stateRef.current = {
      phase,
      corridorProgress,
      hoveredDoorId,
      openingDoorId,
      enteringWorld,
    }
  }, [phase, corridorProgress, hoveredDoorId, openingDoorId, enteringWorld])

  useEffect(() => {
    callbacksRef.current = {
      onHoverDoor,
      onSelectDoor,
      onEnterWorld,
      onWebGLUnsupported,
    }
  }, [onHoverDoor, onSelectDoor, onEnterWorld, onWebGLUnsupported])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      })
    } catch {
      callbacksRef.current.onWebGLUnsupported?.()
      return
    }

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.04
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xf2e8d5)
    scene.fog = new THREE.FogExp2(0xf2e8d5, 0.013)

    const pmremGenerator = new THREE.PMREMGenerator(renderer)
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTexture

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 140)
    camera.position.set(0, 2.2, 13.4)

    // Warm Vintage Sketchbook Daylight
    const hemiLight = new THREE.HemisphereLight(0xfff7e6, 0xcab493, 1.65)
    scene.add(hemiLight)

    const sunLight = new THREE.DirectionalLight(0xfff3db, 1.35)
    sunLight.position.set(-7, 10, 12)
    scene.add(sunLight)

    const roomFill = new THREE.PointLight(0xffeed4, 24, 42)
    roomFill.position.set(0, 4.8, 9.5)
    scene.add(roomFill)

    const hallLight1 = new THREE.PointLight(0xffeed4, 20, 34)
    hallLight1.position.set(0, 4.8, -4)
    scene.add(hallLight1)

    const hallLight2 = new THREE.PointLight(0xffeed4, 20, 34)
    hallLight2.position.set(0, 4.8, -20)
    scene.add(hallLight2)

    // Sketchbook Floor
    const floorTex = createSketchFloorTexture()
    const floorGeo = new THREE.PlaneGeometry(26, 72)
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.65,
      metalness: 0.02,
    })
    const floor = new THREE.Mesh(floorGeo, floorMat)
    floor.rotation.x = -Math.PI / 2
    floor.position.set(0, -0.02, -14)
    scene.add(floor)

    // Watercolor & Ink Materials
    const wallTex = createWatercolorWallTexture()
    const creamWallMat = new THREE.MeshStandardMaterial({
      map: wallTex,
      color: 0xf6eedf,
      roughness: 0.92,
      metalness: 0.01,
    })
    const wainscotingMat = new THREE.MeshStandardMaterial({
      color: 0xfbf5e8,
      roughness: 0.72,
    })
    const inkTrimMat = new THREE.MeshStandardMaterial({
      color: 0x8c5a35,
      roughness: 0.6,
    })
    const ceilingMat = new THREE.MeshStandardMaterial({
      color: 0xf9f2e4,
      roughness: 0.92,
    })
    const doorPanelTex = createDoorPanelTexture()
    const oakWoodMat = new THREE.MeshStandardMaterial({
      map: doorPanelTex,
      color: 0xffffff,
      roughness: 0.54,
    })
    const teakWoodMat = new THREE.MeshStandardMaterial({
      map: doorPanelTex,
      color: 0xe6c7a8,
      roughness: 0.54,
    })
    const beigePlasticMat = new THREE.MeshStandardMaterial({
      color: 0xdccbb1,
      roughness: 0.68,
    })
    const darkInkMat = new THREE.MeshStandardMaterial({
      color: 0x2b2118,
      roughness: 0.65,
    })
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc89d3c,
      roughness: 0.35,
      metalness: 0.75,
    })
    const mugMat = new THREE.MeshStandardMaterial({
      color: 0xb45339,
      roughness: 0.6,
    })

    const artTextures = [0, 1, 2, 3].map((i) => createArtPrintTexture(i))

    // =========================================================================
    // 1990s SKETCHBOOK LANDING ROOM (ENTRANCE)
    // =========================================================================
    const entranceGroup = new THREE.Group()
    entranceGroup.position.set(0, 0, 6.2)
    scene.add(entranceGroup)

    const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(8.5, 6.2, 0.45), creamWallMat)
    wallLeft.position.set(-6.15, 3.1, 0)
    const wallRight = new THREE.Mesh(new THREE.BoxGeometry(8.5, 6.2, 0.45), creamWallMat)
    wallRight.position.set(6.15, 3.1, 0)
    const wallTop = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.8, 0.45), creamWallMat)
    wallTop.position.set(0, 5.3, 0)
    entranceGroup.add(wallLeft, wallRight, wallTop)

    const roomLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6.2, 12), creamWallMat)
    roomLeftWall.position.set(-6.8, 3.1, 5.8)
    const roomRightWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6.2, 12), creamWallMat)
    roomRightWall.position.set(6.8, 3.1, 5.8)
    const roomCeiling = new THREE.Mesh(new THREE.BoxGeometry(14, 0.35, 12), ceilingMat)
    roomCeiling.position.set(0, 6.1, 5.8)
    entranceGroup.add(roomLeftWall, roomRightWall, roomCeiling)

    const wainscotL = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.3, 0.08), wainscotingMat)
    wainscotL.position.set(-6.15, 0.65, 0.25)
    const wainscotR = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.3, 0.08), wainscotingMat)
    wainscotR.position.set(6.15, 0.65, 0.25)
    const crownBack = new THREE.Mesh(new THREE.BoxGeometry(14, 0.16, 0.16), inkTrimMat)
    crownBack.position.set(0, 5.85, 0.25)
    entranceGroup.add(wainscotL, wainscotR, crownBack)

    // Vintage Cursive Portal Banner above Arched Doorway
    const portalSignTex = createPortalSignTexture()
    const portalSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 0.84),
      new THREE.MeshBasicMaterial({ map: portalSignTex, transparent: true })
    )
    portalSign.position.set(0, 5.38, 0.28)
    entranceGroup.add(portalSign)

    // Grand Arched Wooden Doorway (Opened Wide Inward)
    const archTorus = new THREE.Mesh(
      new THREE.TorusGeometry(1.9, 0.15, 16, 48, Math.PI),
      inkTrimMat
    )
    archTorus.position.set(0, 3.2, 0.24)
    const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.26, 3.3, 0.55), inkTrimMat)
    jambL.position.set(-1.95, 1.65, 0.05)
    const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.26, 3.3, 0.55), inkTrimMat)
    jambR.position.set(1.95, 1.65, 0.05)
    entranceGroup.add(archTorus, jambL, jambR)

    // Closed Double Wooden Doors (swing inward when clicked or when Enter My World is clicked)
    const leftPivot = new THREE.Group()
    leftPivot.position.set(-1.82, 2.0, -0.05)
    leftPivot.rotation.y = 0
    const leftDoorLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.8, 4.15, 0.12), oakWoodMat)
    leftDoorLeaf.position.set(0.9, 0, 0)
    leftDoorLeaf.userData = { isEntrance: true }
    const leftHandle = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), brassMat)
    leftHandle.position.set(1.58, -0.1, 0.1)
    leftPivot.add(leftDoorLeaf, leftHandle)

    const rightPivot = new THREE.Group()
    rightPivot.position.set(1.82, 2.0, -0.05)
    rightPivot.rotation.y = 0
    const rightDoorLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.8, 4.15, 0.12), oakWoodMat)
    rightDoorLeaf.position.set(-0.9, 0, 0)
    rightDoorLeaf.userData = { isEntrance: true }
    const rightHandle = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), brassMat)
    rightHandle.position.set(-1.58, -0.1, 0.1)
    rightPivot.add(rightDoorLeaf, rightHandle)

    const clickHintTex = createClickHintTexture()
    const clickHintSign = new THREE.Mesh(
      new THREE.PlaneGeometry(1.45, 0.72),
      new THREE.MeshBasicMaterial({ map: clickHintTex, transparent: true })
    )
    clickHintSign.position.set(2.95, 2.35, 0.3)

    const portalHitPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 4.4),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    )
    portalHitPlane.position.set(0, 2.2, 0.1)
    portalHitPlane.userData = { isEntrance: true }
    entranceGroup.add(leftPivot, rightPivot, clickHintSign, portalHitPlane)

    // Hand-Sketched Gallery Photo Frames on Left Wall
    ;[
      { x: -4.2, y: 2.9, seed: 0 },
      { x: -2.9, y: 2.55, seed: 1 },
      { x: -5.4, y: 2.65, seed: 2 },
    ].forEach((fr) => {
      const frameBox = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.32, 0.06), darkInkMat)
      frameBox.position.set(fr.x, fr.y, 0.26)
      const print = new THREE.Mesh(
        new THREE.PlaneGeometry(0.9, 1.16),
        new THREE.MeshBasicMaterial({ map: artTextures[fr.seed] })
      )
      print.position.set(fr.x, fr.y, 0.295)
      entranceGroup.add(frameBox, print)
    })

    // =========================================================================
    // DEVELOPER WORKSPACE TABLE (RIGHT CORNER OF LANDING ROOM)
    // =========================================================================
    const deskGroup = new THREE.Group()
    deskGroup.position.set(4.15, 0, 2.35)
    deskGroup.rotation.y = -0.32
    entranceGroup.add(deskGroup)

    // Natural Wooden Desk Top & Legs
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.11, 1.45), oakWoodMat)
    deskTop.position.set(0, 1.15, 0)
    deskGroup.add(deskTop)
    ;[
      [-1.4, 0.57, -0.56],
      [1.4, 0.57, -0.56],
      [-1.4, 0.57, 0.56],
      [1.4, 0.57, 0.56],
    ].forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.14, 0.09), teakWoodMat)
      leg.position.set(lx, ly, lz)
      deskGroup.add(leg)
    })

    // Open Laptop with Syntax-Highlighted Code Screen
    const crtTex = createRetroCrtTexture()
    const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.04, 0.78), beigePlasticMat)
    laptopBase.position.set(0.28, 1.22, 0.16)
    laptopBase.rotation.y = -0.14
    const laptopKeys = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.015, 0.44), darkInkMat)
    laptopKeys.position.set(0.27, 1.245, 0.22)
    laptopKeys.rotation.y = -0.14

    const laptopLid = new THREE.Group()
    laptopLid.position.set(0.32, 1.24, -0.22)
    laptopLid.rotation.y = -0.14
    laptopLid.rotation.x = -0.22
    const lidShell = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.76, 0.04), beigePlasticMat)
    lidShell.position.set(0, 0.38, 0)
    const codeScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.04, 0.66),
      new THREE.MeshBasicMaterial({ map: crtTex })
    )
    codeScreen.position.set(0, 0.38, 0.025)
    laptopLid.add(lidShell, codeScreen)
    deskGroup.add(laptopBase, laptopKeys, laptopLid)

    // Warm Brass Desk Lamp (Left of Laptop)
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.05, 16), brassMat)
    lampBase.position.set(-1.12, 1.23, -0.18)
    const lampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.72, 10), brassMat)
    lampArm.position.set(-1.12, 1.58, -0.18)
    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.22, 16), brassMat)
    lampShade.position.set(-0.96, 1.9, -0.18)
    lampShade.rotation.z = -0.45
    const lampBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xfff3c4 })
    )
    lampBulb.position.set(-0.92, 1.82, -0.18)
    deskGroup.add(lampBase, lampArm, lampShade, lampBulb)

    // Ceramic Coffee Mug & Resting Spoon
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.085, 0.2, 16), wainscotingMat)
    mug.position.set(-0.56, 1.3, 0.24)
    const coffeeTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.088, 0.02, 16),
      darkInkMat
    )
    coffeeTop.position.set(-0.56, 1.395, 0.24)
    const spoon = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.015, 0.03), beigePlasticMat)
    spoon.position.set(-0.42, 1.215, 0.42)
    spoon.rotation.y = 0.4
    deskGroup.add(mug, coffeeTop, spoon)

    // Small Potted Plant (Right Corner of Desk)
    const potMat = new THREE.MeshStandardMaterial({ color: 0xb45339, roughness: 0.72 })
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x4d7c4f, roughness: 0.75 })
    const deskPot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.22, 16), potMat)
    deskPot.position.set(1.28, 1.31, -0.25)
    const deskPlant = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2, 1), leafMat)
    deskPlant.position.set(1.28, 1.54, -0.25)
    deskGroup.add(deskPot, deskPlant)

    // Fountain Pen & Paper
    const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 8), darkInkMat)
    pen.rotation.z = Math.PI / 2
    pen.rotation.y = 0.35
    pen.position.set(-0.82, 1.22, 0.38)
    deskGroup.add(pen)

    // Tucked-in Wooden Desk Chair
    const chairGroup = new THREE.Group()
    chairGroup.position.set(0.18, 0, 1.15)
    chairGroup.rotation.y = 0.2
    const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.09, 0.68), teakWoodMat)
    chairSeat.position.set(0, 0.72, 0)
    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.85, 0.08), oakWoodMat)
    chairBack.position.set(0, 1.18, 0.3)
    const chairLegs = [
      [-0.3, 0.35, -0.28],
      [0.3, 0.35, -0.28],
      [-0.3, 0.35, 0.28],
      [0.3, 0.35, 0.28],
    ]
    chairLegs.forEach(([cx, cy, cz]) => {
      const cLeg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.7, 0.07), teakWoodMat)
      cLeg.position.set(cx, cy, cz)
      chairGroup.add(cLeg)
    })
    chairGroup.add(chairSeat, chairBack)
    deskGroup.add(chairGroup)

    // =========================================================================
    // HAND-SKETCHED CORRIDOR HALLWAY
    // =========================================================================
    const corridorGroup = new THREE.Group()
    scene.add(corridorGroup)

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6.2, 38), creamWallMat)
    leftWall.position.set(-4.6, 3.1, -14)
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6.2, 38), creamWallMat)
    rightWall.position.set(4.6, 3.1, -14)
    const ceilingMesh = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.35, 38), ceilingMat)
    ceilingMesh.position.set(0, 6.0, -14)
    const endWall = new THREE.Mesh(new THREE.BoxGeometry(9.6, 6.2, 0.5), creamWallMat)
    endWall.position.set(0, 3.1, -32.2)
    corridorGroup.add(leftWall, rightWall, ceilingMesh, endWall)

    const leftWainscot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.3, 38), wainscotingMat)
    leftWainscot.position.set(-4.38, 0.65, -14)
    const rightWainscot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.3, 38), wainscotingMat)
    rightWainscot.position.set(4.38, 0.65, -14)
    const leftCrown = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 38), inkTrimMat)
    leftCrown.position.set(-4.35, 5.72, -14)
    const rightCrown = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 38), inkTrimMat)
    rightCrown.position.set(4.35, 5.72, -14)
    corridorGroup.add(leftWainscot, rightWainscot, leftCrown, rightCrown)

    // Hanging Corridor Ceiling Lamps with gentle ambient sway
    const hangingLamps = []
    for (let z = 0; z >= -26; z -= 6.5) {
      const lampPivot = new THREE.Group()
      lampPivot.position.set(0, 5.85, z)
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.75, 8), darkInkMat)
      cord.position.set(0, -0.38, 0)
      const shade = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.24, 18), darkInkMat)
      shade.position.set(0, -0.78, 0)
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xfff5d6 })
      )
      bulb.position.set(0, -0.88, 0)
      lampPivot.add(cord, shade, bulb)
      corridorGroup.add(lampPivot)
      hangingLamps.push(lampPivot)
    }

    // Gallery Frames along Hallway
    ;[
      { x: -4.34, y: 2.8, z: 0.8, side: 'left', seed: 0 },
      { x: -4.34, y: 2.9, z: -5.4, side: 'left', seed: 1 },
      { x: -4.34, y: 2.75, z: -12.5, side: 'left', seed: 2 },
      { x: -4.34, y: 2.85, z: -19.5, side: 'left', seed: 3 },
      { x: -4.34, y: 2.8, z: -26.5, side: 'left', seed: 0 },
      { x: 4.34, y: 2.85, z: -1.8, side: 'right', seed: 2 },
      { x: 4.34, y: 2.75, z: -5.6, side: 'right', seed: 3 },
      { x: 4.34, y: 2.9, z: -12.8, side: 'right', seed: 0 },
      { x: 4.34, y: 2.8, z: -19.4, side: 'right', seed: 1 },
      { x: 4.34, y: 2.85, z: -26.6, side: 'right', seed: 2 },
    ].forEach((fc) => {
      const fGroup = new THREE.Group()
      fGroup.position.set(fc.x, fc.y, fc.z)
      fGroup.rotation.y = fc.side === 'left' ? Math.PI / 2 : -Math.PI / 2

      const outerBox = new THREE.Mesh(new THREE.BoxGeometry(1.22, 1.52, 0.06), darkInkMat)
      const printPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(1.06, 1.36),
        new THREE.MeshBasicMaterial({ map: artTextures[fc.seed] })
      )
      printPlane.position.z = 0.035
      fGroup.add(outerBox, printPlane)
      corridorGroup.add(fGroup)
    })

    // 5 Hand-Sketched Wooden Chapter Doors
    const doorObjects = []
    const interactiveMeshes = [leftDoorLeaf, rightDoorLeaf, portalHitPlane]

    doorsData.forEach((door, dIdx) => {
      const dGroup = new THREE.Group()
      const xPos = door.side === 'left' ? -4.22 : door.side === 'right' ? 4.22 : 0
      const rotY = door.side === 'left' ? Math.PI / 2 - 0.08 : door.side === 'right' ? -Math.PI / 2 + 0.08 : 0
      dGroup.position.set(xPos, 0, door.corridorZ)
      dGroup.rotation.y = rotY

      const fLeft = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.85, 0.26), inkTrimMat)
      fLeft.position.set(-1.14, 1.92, 0)
      const fRight = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.85, 0.26), inkTrimMat)
      fRight.position.set(1.14, 1.92, 0)
      const fTop = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.24, 0.3), inkTrimMat)
      fTop.position.set(0, 3.88, 0)
      dGroup.add(fLeft, fRight, fTop)

      const interiorBackdrop = new THREE.Mesh(
        new THREE.PlaneGeometry(2.05, 3.65),
        new THREE.MeshBasicMaterial({ color: 0xfff6e5 })
      )
      interiorBackdrop.position.set(0, 1.85, -0.1)
      dGroup.add(interiorBackdrop)

      const pivot = new THREE.Group()
      const isRight = door.side === 'right'
      pivot.position.set(isRight ? 1.02 : -1.02, 1.85, 0.04)

      const leafMat = dIdx % 2 === 0 ? oakWoodMat : teakWoodMat
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(2.02, 3.55, 0.11), leafMat)
      leaf.position.set(isRight ? -1.01 : 1.01, 0, 0)
      leaf.userData = { doorId: door.id }

      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.07, 0.2), brassMat)
      handle.position.set(isRight ? -1.75 : 1.75, -0.08, 0.06)

      pivot.add(leaf, handle)
      dGroup.add(pivot)
      interactiveMeshes.push(leaf)

      const plaqueTex = createDoorPlaqueTexture(door)
      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(2.3, 0.8),
        new THREE.MeshBasicMaterial({ map: plaqueTex, transparent: true })
      )
      plaque.position.set(0, 4.46, 0.12)
      dGroup.add(plaque)

      corridorGroup.add(dGroup)
      doorObjects.push({
        id: door.id,
        side: door.side,
        group: dGroup,
        pivot,
        plaqueTex,
      })
    })

    // Mouse & Raycaster
    const mouse = new THREE.Vector2(0, 0)
    const raycaster = new THREE.Raycaster()

    const onMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1

      if (stateRef.current.phase === 'room') return

      raycaster.setFromCamera(mouse, camera)
      const hits = raycaster.intersectObjects(interactiveMeshes, false)
      if (hits.length > 0) {
        const hit = hits[0].object
        if (hit.userData.isEntrance && stateRef.current.phase === 'entrance') {
          renderer.domElement.style.cursor = 'pointer'
          callbacksRef.current.onHoverDoor?.('entrance')
          return
        }
        if (hit.userData.doorId && stateRef.current.phase === 'corridor') {
          renderer.domElement.style.cursor = 'pointer'
          callbacksRef.current.onHoverDoor?.(hit.userData.doorId)
          return
        }
      }
      renderer.domElement.style.cursor = 'default'
      callbacksRef.current.onHoverDoor?.(null)
    }

    const onClick = () => {
      if (stateRef.current.phase === 'room') return
      raycaster.setFromCamera(mouse, camera)
      const hits = raycaster.intersectObjects(interactiveMeshes, false)
      if (hits.length > 0) {
        const hit = hits[0].object
        if (hit.userData.isEntrance && stateRef.current.phase === 'entrance') {
          callbacksRef.current.onEnterWorld?.()
        } else if (hit.userData.doorId && stateRef.current.phase === 'corridor') {
          callbacksRef.current.onSelectDoor?.(hit.userData.doorId)
        }
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    renderer.domElement.addEventListener('click', onClick)

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let animId = 0
    const clock = new THREE.Clock()
    let prevEntering = false
    let prevOpeningId = null
    let prevPhase = stateRef.current.phase

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()
      const {
        phase: curPhase,
        corridorProgress: curProgress,
        hoveredDoorId: curHovered,
        openingDoorId: curOpening,
        enteringWorld: curEntering,
      } = stateRef.current

      hangingLamps.forEach((lamp, li) => {
        lamp.rotation.z = Math.sin(elapsed * 1.1 + li * 0.9) * 0.025
      })

      if (curEntering && !prevEntering) {
        gsap.to(leftPivot.rotation, { y: -1.42, duration: 0.85, ease: 'power3.out' })
        gsap.to(rightPivot.rotation, { y: 1.42, duration: 0.85, ease: 'power3.out' })
        gsap.to(camera.position, { x: 0, z: 3.4, y: 2.0, duration: 1.25, delay: 0.18, ease: 'power3.inOut' })
      }
      prevEntering = curEntering

      if (curPhase === 'entrance' && prevPhase !== 'entrance') {
        gsap.to(leftPivot.rotation, { y: 0, duration: 0.65, ease: 'power2.out' })
        gsap.to(rightPivot.rotation, { y: 0, duration: 0.65, ease: 'power2.out' })
        gsap.to(camera.position, { x: 0, y: 2.2, z: 13.4, duration: 0.9, ease: 'power2.out' })
      }

      if (curOpening && curOpening !== prevOpeningId) {
        const targetDoor = doorObjects.find((d) => d.id === curOpening)
        if (targetDoor) {
          const openAngle = targetDoor.side === 'right' ? 1.42 : -1.42
          gsap.to(targetDoor.pivot.rotation, { y: openAngle, duration: 0.75, ease: 'power3.out' })
          gsap.to(camera.position, {
            x: targetDoor.group.position.x * 0.35,
            z: targetDoor.group.position.z + 3.4,
            duration: 0.85,
            ease: 'power2.inOut',
          })
        }
      }
      if (!curOpening && prevOpeningId) {
        doorObjects.forEach((d) => {
          gsap.to(d.pivot.rotation, { y: 0, duration: 0.6, ease: 'power2.out' })
        })
      }
      prevOpeningId = curOpening
      prevPhase = curPhase

      entranceGroup.visible = curPhase !== 'room'
      corridorGroup.visible = curPhase === 'corridor' || curPhase === 'entrance'
      floor.visible = curPhase !== 'room'

      if (curPhase === 'entrance' && !curEntering) {
        camera.position.x += (mouse.x * 0.55 - camera.position.x) * 0.05
        camera.position.y += (2.2 + mouse.y * 0.25 - camera.position.y) * 0.05
        camera.lookAt(0, 2.25, 4.5)
        const targetEntranceAjar = curHovered === 'entrance' ? 0.14 : 0
        leftPivot.rotation.y += (-targetEntranceAjar - leftPivot.rotation.y) * 0.1
        rightPivot.rotation.y += (targetEntranceAjar - rightPivot.rotation.y) * 0.1
      } else if (curPhase === 'corridor' && !curOpening) {
        const targetZ = 3.4 - curProgress * 26.5
        camera.position.z += (targetZ - camera.position.z) * 0.08
        camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.06
        camera.position.y += (2.0 + mouse.y * 0.2 - camera.position.y) * 0.06
        camera.lookAt(mouse.x * 0.75, 2.0 + mouse.y * 0.2, camera.position.z - 8)
      }

      doorObjects.forEach((d) => {
        const isHovered = curHovered === d.id
        if (!curOpening) {
          const ajarAngle = isHovered ? (d.side === 'right' ? 0.22 : -0.22) : 0
          d.pivot.rotation.y += (ajarAngle - d.pivot.rotation.y) * 0.1
        }
      })

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.domElement.removeEventListener('click', onClick)
      doorObjects.forEach((d) => d.plaqueTex.dispose())
      artTextures.forEach((t) => t.dispose())
      floorTex.dispose()
      wallTex.dispose()
      crtTex.dispose()
      doorPanelTex.dispose()
      clickHintTex.dispose()
      portalSignTex.dispose()
      floorGeo.dispose()
      floorMat.dispose()
      creamWallMat.dispose()
      wainscotingMat.dispose()
      inkTrimMat.dispose()
      ceilingMat.dispose()
      oakWoodMat.dispose()
      teakWoodMat.dispose()
      beigePlasticMat.dispose()
      darkInkMat.dispose()
      brassMat.dispose()
      mugMat.dispose()
      potMat.dispose()
      leafMat.dispose()
      envTexture.dispose()
      pmremGenerator.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="three-world-canvas"
      style={{ pointerEvents: phase === 'room' ? 'none' : 'auto' }}
      aria-hidden="true"
    />
  )
}

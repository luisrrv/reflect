import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import './App.css';

/* ---- Inline icons (replacing react-icons) ---- */
const CameraIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
    <circle cx="12" cy="13" r="4"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.337-2.22-.252-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
  </svg>
);

const ReactIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 10.11c1.03 0 1.87.84 1.87 1.89 0 1-.84 1.85-1.87 1.85S10.13 13 10.13 12c0-1.05.84-1.89 1.87-1.89M7.37 20c.63.38 2.01-.2 3.6-1.7-.52-.59-1.03-1.23-1.51-1.9a22.7 22.7 0 01-2.4-.36c-.51 2.14-.32 3.61.31 3.96m.71-5.74l-.29-.51c-.11.29-.22.58-.29.86.27.06.57.11.88.16l-.3-.51m6.54-.76l.81-1.5-.81-1.5c-.3-.53-.62-1-.91-1.47C13.17 9 12.6 9 12 9c-.6 0-1.17 0-1.71.03-.29.47-.61.94-.91 1.47L8.57 12l.81 1.5c.3.53.62 1 .91 1.47.54.03 1.11.03 1.71.03.6 0 1.17 0 1.71-.03.29-.47.61-.94.91-1.47M12 6.78c-.19.22-.39.45-.59.72h1.18c-.2-.27-.4-.5-.59-.72m0 10.44c.19-.22.39-.45.59-.72h-1.18c.2.27.4.5.59.72M16.62 4c-.62-.38-2 .2-3.59 1.7.52.59 1.03 1.23 1.51 1.9.82.08 1.63.2 2.4.36.51-2.14.32-3.61-.32-3.96m-.7 5.74l.29.51c.11-.29.22-.58.29-.86-.27-.06-.57-.11-.88-.16l.3.51m1.45-7.05c1.47.84 1.63 3.05 1.01 5.63 2.54.75 4.37 1.99 4.37 3.68 0 1.69-1.83 2.93-4.37 3.68.62 2.58.46 4.79-1.01 5.63-1.46.84-3.45-.12-5.37-1.95-1.92 1.83-3.91 2.79-5.38 1.95-1.46-.84-1.62-3.05-1-5.63-2.54-.75-4.37-1.99-4.37-3.68 0-1.69 1.83-2.93 4.37-3.68-.62-2.58-.46-4.79 1-5.63 1.47-.84 3.46.12 5.38 1.95 1.92-1.83 3.91-2.79 5.37-1.95M17.08 12c.34.75.64 1.5.89 2.26 2.1-.63 3.28-1.53 3.28-2.26 0-.73-1.18-1.63-3.28-2.26-.25.76-.55 1.51-.89 2.26M6.92 12c-.34-.75-.64-1.5-.89-2.26-2.1.63-3.28 1.53-3.28 2.26 0 .73 1.18 1.63 3.28 2.26.25-.76.55-1.51.89-2.26m9 2.26l-.3.51c.31-.05.61-.1.88-.16-.07-.28-.18-.57-.29-.86l-.29.51m-2.89 4.04c1.59 1.5 2.97 2.08 3.59 1.7.64-.35.83-1.82.32-3.96-.77.16-1.58.28-2.4.36-.48.67-.99 1.31-1.51 1.9M8.08 9.74l.3-.51c-.31.05-.61.1-.88.16.07.28.18.57.29.86l.29-.51m2.89-4.04C9.38 4.2 8 3.62 7.37 4c-.63.35-.82 1.82-.31 3.96a22.7 22.7 0 012.4-.36c.48-.67.99-1.31 1.51-1.9z"/>
  </svg>
);

const TypeScriptIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 011.306.34v2.458a3.95 3.95 0 00-.643-.361 5.093 5.093 0 00-.717-.26 5.453 5.453 0 00-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 00-.623.242c-.17.104-.3.229-.393.374a.888.888 0 00-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 01-1.012 1.085 4.38 4.38 0 01-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 01-1.84-.164 5.544 5.544 0 01-1.512-.493v-2.63a5.033 5.033 0 003.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 00-.074-1.089 2.12 2.12 0 00-.537-.5 5.597 5.597 0 00-.807-.444 27.72 27.72 0 00-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 011.47-.629 7.536 7.536 0 011.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/>
  </svg>
);

const ThreeJsIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
    <path d="M13 13l6 6"/>
  </svg>
);

const Reflect = () => {
  const fadeFactorRef = useRef(0);
  const fadeTargetRef = useRef(0);
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const orbRef = useRef<THREE.Mesh | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoTextureRef = useRef<THREE.VideoTexture | null>(null);
  const webcamSphereRef = useRef<THREE.Mesh | null>(null);
  const cameraEnabledRef = useRef(false);
  const shadowFadeRef = useRef(0);
  const shadowTargetRef = useRef(1);
  const dirLightRef = useRef<THREE.DirectionalLight | null>(null);

  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [isStarting, setIsStarting] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;
    mount.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.rotateSpeed = 1;
    controls.dampingFactor = 0.05;
    controls.minPolarAngle = Math.PI / 2;
    controls.maxPolarAngle = Math.PI / 2;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.intensity = 0;
    dirLight.position.set(5, 10, 5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.radius = 4;
    dirLight.shadow.bias = -0.001;
    dirLightRef.current = dirLight;
    scene.add(dirLight);

    scene.background = new THREE.Color('#111');

    const geometry = new THREE.SphereGeometry(1, 128, 128);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xaaaaaa,
      metalness: 1,
      roughness: 0.05,
      envMapIntensity: 1.2,
      clearcoat: 0.6,
      clearcoatRoughness: 0.1,
    });

    const orb = new THREE.Mesh(geometry, material);
    orb.scale.set(0.85, 0.85, 0.85);
    orb.castShadow = true;
    orbRef.current = orb;
    scene.add(orb);

    const textureLoader = new THREE.TextureLoader();
    const rockColorMap = textureLoader.load('/textures/rock/color.jpg');
    const rockNormalMap = textureLoader.load('/textures/rock/normal.jpg');
    const rockRoughnessMap = textureLoader.load('/textures/rock/roughness.jpg');
    const rockAOMap = textureLoader.load('/textures/rock/ao.jpg');
    const displacementMap = textureLoader.load('/textures/rock/displacement.jpg');
    displacementMap.wrapS = displacementMap.wrapT = THREE.RepeatWrapping;
    displacementMap.repeat.set(4, 4);

    rockColorMap.wrapS = rockColorMap.wrapT = THREE.RepeatWrapping;
    rockColorMap.repeat.set(4, 4);
    rockNormalMap.wrapS = rockNormalMap.wrapT = THREE.RepeatWrapping;
    rockNormalMap.repeat.set(4, 4);
    rockRoughnessMap.wrapS = rockRoughnessMap.wrapT = THREE.RepeatWrapping;
    rockRoughnessMap.repeat.set(4, 4);
    rockAOMap.wrapS = rockAOMap.wrapT = THREE.RepeatWrapping;
    rockAOMap.repeat.set(4, 4);

    const floorMaterial = new THREE.MeshStandardMaterial({
      map: rockColorMap,
      normalMap: rockNormalMap,
      roughnessMap: rockRoughnessMap,
      aoMap: rockAOMap,
      displacementMap: displacementMap,
      displacementScale: 0.3,
      metalness: 0.1,
      roughness: 0.7,
    });

    const floorGeometry = new THREE.PlaneGeometry(20, 20, 128, 128);
    floorGeometry.computeVertexNormals();
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1;
    floor.receiveShadow = true;
    scene.add(floor);

    const starsGeometry = new THREE.SphereGeometry(50, 64, 64);
    const starsMaterial = new THREE.MeshBasicMaterial({
      color: 0x000011,
      side: THREE.BackSide,
    });
    const stars = new THREE.Mesh(starsGeometry, starsMaterial);
    scene.add(stars);

    const starCount = 1000;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = THREE.MathUtils.randFloat(30, 48);
      const theta = THREE.MathUtils.randFloat(0, Math.PI * 2);
      const phi = THREE.MathUtils.randFloat(0, Math.PI);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.2,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.8,
    });
    const starsPoints = new THREE.Points(starGeometry, starMaterial);
    scene.add(starsPoints);

    const cubeRenderTarget = new THREE.WebGLCubeRenderTarget(512, {
      format: THREE.RGBAFormat,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
    });
    const cubeCamera = new THREE.CubeCamera(0.1, 1000, cubeRenderTarget);
    scene.add(cubeCamera);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    const videoPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    videoPlane.position.z = -10;
    scene.add(videoPlane);

    const animate = () => {
      requestAnimationFrame(animate);
      starMaterial.opacity = 0.7 + 0.3 * Math.sin(Date.now() * 0.001);
      fadeFactorRef.current += (fadeTargetRef.current - fadeFactorRef.current) * 0.05;
      shadowFadeRef.current += (shadowTargetRef.current - shadowFadeRef.current) * 0.05;

      if (dirLightRef.current) {
        dirLightRef.current.intensity = shadowFadeRef.current;
      }

      if (orbRef.current) {
        const mat = orbRef.current.material as THREE.MeshPhysicalMaterial;
        if (cameraEnabledRef.current && videoTextureRef.current) {
          videoTextureRef.current.needsUpdate = true;
        }

        const showWebcam = fadeFactorRef.current > 0.01;
        const webcamSphere = webcamSphereRef.current;
        const floorMesh = sceneRef.current?.children.find(
          (obj) =>
            obj instanceof THREE.Mesh &&
            obj.geometry instanceof THREE.PlaneGeometry &&
            obj !== webcamSphere
        ) as THREE.Mesh | undefined;

        if (webcamSphere) webcamSphere.visible = showWebcam;
        if (floorMesh && showWebcam) floorMesh.visible = false;

        cubeCamera.position.copy(orbRef.current.position);
        cubeCamera.update(renderer, scene);

        if (webcamSphere) webcamSphere.visible = false;
        if (floorMesh) floorMesh.visible = true;

        mat.envMap = cubeRenderTarget.texture;
        mat.needsUpdate = true;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach((t) => t.stop());
      }
      controls.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  const toggleCamera = async () => {
    if (cameraEnabled) {
      fadeTargetRef.current = 0;
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach((t) => t.stop());
        videoRef.current.srcObject = null;
      }
      if (videoTextureRef.current) {
        videoTextureRef.current.dispose();
        videoTextureRef.current = null;
      }
      shadowTargetRef.current = 1;
      cameraEnabledRef.current = false;
      setCameraEnabled(false);
    } else {
      setIsStarting(true);
      fadeTargetRef.current = 1;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        const video = document.createElement('video');
        video.autoplay = true;
        video.muted = true;
        video.playsInline = true;
        video.srcObject = stream;
        await video.play();
        videoRef.current = video;

        const scene = sceneRef.current;
        if (!scene) return;

        const videoTexture = new THREE.VideoTexture(video);
        videoTexture.colorSpace = THREE.SRGBColorSpace;
        videoTextureRef.current = videoTexture;

        const vp = scene.children.find(
          (child) =>
            child instanceof THREE.Mesh &&
            child.geometry instanceof THREE.PlaneGeometry &&
            (child.material as THREE.MeshBasicMaterial).visible === false
        ) as THREE.Mesh | undefined;

        if (vp && videoTexture) {
          (vp.material as THREE.MeshBasicMaterial).map = videoTexture;
          (vp.material as THREE.MeshBasicMaterial).needsUpdate = true;
        }

        const webcamGeometry = new THREE.SphereGeometry(5, 64, 64);
        const webcamMaterial = new THREE.MeshBasicMaterial({
          map: videoTexture,
          side: THREE.BackSide,
        });
        const webcamSphere = new THREE.Mesh(webcamGeometry, webcamMaterial);
        webcamSphere.scale.x = -1;
        webcamSphere.visible = false;
        scene.add(webcamSphere);
        webcamSphereRef.current = webcamSphere;

        shadowTargetRef.current = 1;
        cameraEnabledRef.current = true;
        setCameraEnabled(true);
      } catch (err) {
        console.error('Camera error:', err);
        alert('Could not enable camera. Please check permissions.');
      } finally {
        setIsStarting(false);
      }
    }
  };

  return (
    <div className="reflect-container">
      <header className="reflect-header">
        <div className="left" />
        <div className="right">
          {isStarting && <div className="starting-indicator" />}
          <span className="text"><CameraIcon /></span>
          <div className="toggle">
            <input
              type="checkbox"
              id="btn"
              checked={cameraEnabled}
              onChange={toggleCamera}
            />
            <label htmlFor="btn">
              <span className="thumb" />
            </label>
            <div className="light" />
          </div>
        </div>
      </header>

      <section ref={mountRef} className="reflect-content" />

      <footer className="reflect-footer">
        <div className="text top">Camera never records or stores anything.</div>
        <div className="bottom">
          <div className="text">
            Designed and coded by{' '}
            <a href="https://github.com/luisrrv" target="_blank" rel="noreferrer">
              <GitHubIcon /> luisrrv.
            </a>
          </div>
          <div className="logos text">
            <a href="https://react.dev" target="_blank" rel="noreferrer" className="react"><ReactIcon /></a>
            <a href="https://www.typescriptlang.org" target="_blank" rel="noreferrer" className="ts"><TypeScriptIcon /></a>
            <a href="https://threejs.org" target="_blank" rel="noreferrer" className="threejs"><ThreeJsIcon /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Reflect;
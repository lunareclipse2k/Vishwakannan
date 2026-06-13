import * as THREE from "three";
import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";
import WebGLErrorBoundary from "./WebGLErrorBoundary";
import { canUseWebGLRenderer } from "./utils/webgl";

const imageUrls = [
  "/images/figma.png",
  "/images/photoshop.png",
  "/images/illustrator.png",
  "/images/ae.png",
  "/images/premiere.png",
  "/images/wordpress.png",
  "/images/shopify.png",
  "/images/midjourney.png",
];

const loadDuplicatedTexture = (url: string): Promise<THREE.Texture> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width * 2;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "rgba(255, 255, 255, 0)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        ctx.drawImage(img, img.width, 0);
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      resolve(texture);
    };
    img.onerror = () => {
      const loader = new THREE.TextureLoader();
      loader.load(url, resolve, undefined, () => resolve(new THREE.Texture()));
    };
    img.src = url;
  });
};

const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

const spheres = [...Array(30)].map(() => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive) return;
    delta = Math.min(0.1, delta);
    const impulse = vec
      .copy(api.current!.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );

    api.current?.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);
  const [webglAvailable] = useState(() => canUseWebGLRenderer());
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const threshold = document
        .getElementById("work")!
        .getBoundingClientRect().top;
      setIsActive(scrollY > threshold);
    };

    const headerLinks = document.querySelectorAll(".header a");
    const activeListeners: Array<{
      element: HTMLAnchorElement;
      handler: () => void;
    }> = [];
    const activeIntervals: number[] = [];
    const activeTimeouts: number[] = [];

    headerLinks.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      const handler = () => {
        const interval = window.setInterval(() => {
          handleScroll();
        }, 10);
        activeIntervals.push(interval);
        
        const timeout = window.setTimeout(() => {
          window.clearInterval(interval);
          const index = activeIntervals.indexOf(interval);
          if (index > -1) activeIntervals.splice(index, 1);
        }, 1000);
        activeTimeouts.push(timeout);
      };
      element.addEventListener("click", handler);
      activeListeners.push({ element, handler });
    });

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      activeListeners.forEach(({ element, handler }) => {
        element.removeEventListener("click", handler);
      });
      activeIntervals.forEach((interval) => window.clearInterval(interval));
      activeTimeouts.forEach((timeout) => window.clearTimeout(timeout));
    };
  }, []);
  const [materials, setMaterials] = useState<THREE.MeshPhysicalMaterial[]>([]);

  useEffect(() => {
    let active = true;
    Promise.all(imageUrls.map(loadDuplicatedTexture)).then((loadedTextures) => {
      if (!active) return;
      const mats = loadedTextures.map(
        (texture) =>
          new THREE.MeshPhysicalMaterial({
            map: texture,
            emissive: "#ffffff",
            emissiveMap: texture,
            emissiveIntensity: 0.35,
            metalness: 0.5,
            roughness: 1,
            clearcoat: 0.1,
          })
      );
      setMaterials(mats);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      materials.forEach((mat) => {
        if (mat.map) {
          mat.map.dispose();
        }
        if (mat.emissiveMap) {
          mat.emissiveMap.dispose();
        }
        mat.dispose();
      });
    };
  }, [materials]);

  const toolsList = [
    { name: "Figma", image: "/images/figma.png" },
    { name: "Photoshop", image: "/images/photoshop.png" },
    { name: "Illustrator", image: "/images/illustrator.png" },
    { name: "After Effects", image: "/images/ae.png" },
    { name: "Premiere Pro", image: "/images/premiere.png" },
    { name: "WordPress", image: "/images/wordpress.png" },
    { name: "Shopify", image: "/images/shopify.png" },
    { name: "Midjourney", image: "/images/midjourney.png" },
  ];

  const fallback = (
    <div className="techstack-grid-container">
      <div className="techstack-grid">
        {toolsList.map((tool) => (
          <div className="tech-tool-card" key={tool.name}>
            <div className="tech-tool-icon-wrap">
              <img src={tool.image} alt={tool.name} className="tech-tool-icon" />
            </div>
            <span className="tech-tool-name">{tool.name}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="techstack">
      <h2> My Techstack</h2>

      {webglAvailable && isDesktop ? (
        <WebGLErrorBoundary fallback={fallback}>
          <Canvas
            shadows
            gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
            camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
            onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
            className="tech-canvas"
          >
            <ambientLight intensity={1} />
            <spotLight
              position={[20, 20, 25]}
              penumbra={1}
              angle={0.2}
              color="white"
              castShadow
              shadow-mapSize={[512, 512]}
            />
            <directionalLight position={[0, 5, -4]} intensity={2} />
            <Physics gravity={[0, 0, 0]}>
              <Pointer isActive={isActive} />
              {materials.length > 0 && spheres.map((props, i) => (
                <SphereGeo
                  key={i}
                  {...props}
                  material={materials[i % materials.length]}
                  isActive={isActive}
                />
              ))}
            </Physics>
            <Environment
              files="/models/char_enviorment.hdr"
              environmentIntensity={0.5}
              environmentRotation={[0, 4, 2]}
            />
            <EffectComposer enableNormalPass={false}>
              <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
            </EffectComposer>
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
};

export default TechStack;

import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Center,
  Environment,
  Float,
  RoundedBox,
  useGLTF,
} from '@react-three/drei';
import * as THREE from 'three';

const HAS_ARABIC = /[\u0600-\u06FF]/;

function drawQrMock(ctx, x, y, size, color) {
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x - 8, y - 8, size + 16, size + 16);
  ctx.fillStyle = color;
  const cells = 7;
  const cell = size / cells;
  const pattern = [
    [1, 1, 1, 0, 1, 1, 1],
    [1, 0, 1, 1, 1, 0, 1],
    [1, 1, 1, 0, 1, 1, 1],
    [0, 1, 0, 1, 0, 1, 0],
    [1, 1, 1, 1, 1, 0, 1],
    [1, 0, 1, 0, 1, 1, 0],
    [1, 1, 1, 0, 1, 0, 1],
  ];
  for (let r = 0; r < cells; r += 1) {
    for (let c = 0; c < cells; c += 1) {
      if (pattern[r][c]) {
        ctx.fillRect(x + c * cell, y + r * cell, cell - 1, cell - 1);
      }
    }
  }
}

function createCardTexture({
  side,
  name,
  role,
  company,
  phone,
  city,
  formatId,
  includeQr,
}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1020;
  canvas.height = 660;
  const ctx = canvas.getContext('2d');

  const isKraft = formatId === 'kraft-300';
  const isBrillant = formatId === 'brillant-350';

  if (isKraft) {
    ctx.fillStyle = '#C8AD88';
  } else if (isBrillant) {
    ctx.fillStyle = '#FFFFFF';
  } else {
    ctx.fillStyle = '#F5F5F4';
  }
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = isKraft ? 'rgba(60,40,20,0.035)' : 'rgba(0,0,0,0.015)';
  for (let i = 0; i < 1800; i += 1) {
    const x = (i * 97) % canvas.width;
    const y = (i * 53) % canvas.height;
    ctx.fillRect(x, y, 2, 2);
  }

  const primary = isKraft ? '#231A12' : '#09090B';
  const secondary = isKraft ? '#544332' : '#52525B';
  const accent = isKraft ? '#7C2D12' : '#1D4ED8';

  const displayName = name || 'Yacine Mansouri';
  const displayRole = role || 'Architecte DPLG';
  const displayCompany = company || 'EL TWASSOL';
  const isArabicText =
    HAS_ARABIC.test(displayName) ||
    HAS_ARABIC.test(displayRole) ||
    HAS_ARABIC.test(displayCompany);

  const fontStack = isArabicText
    ? '"Cairo", "DM Sans", sans-serif'
    : '"DM Sans", "Cairo", sans-serif';

  if (side === 'front') {
    const textX = isArabicText ? 948 : 72;
    ctx.textAlign = isArabicText ? 'right' : 'left';

    ctx.fillStyle = accent;
    ctx.fillRect(isArabicText ? 900 : 72, 68, 48, 6);

    ctx.fillStyle = accent;
    ctx.font = `600 24px ${fontStack}`;
    ctx.fillText(
      isArabicText ? displayCompany : displayCompany.toUpperCase(),
      textX,
      118
    );

    ctx.fillStyle = secondary;
    ctx.font = '500 20px "DM Sans", sans-serif';
    ctx.textAlign = isArabicText ? 'left' : 'right';
    ctx.fillText('85 × 55 mm', isArabicText ? 72 : 948, 118);

    ctx.textAlign = isArabicText ? 'right' : 'left';
    ctx.fillStyle = primary;
    ctx.font = `700 54px ${fontStack}`;
    ctx.fillText(displayName, textX, 330);

    ctx.fillStyle = secondary;
    ctx.font = `500 28px ${fontStack}`;
    ctx.fillText(displayRole, textX, 382);

    ctx.strokeStyle = isKraft ? 'rgba(35,26,18,0.16)' : 'rgba(9,9,11,0.1)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(72, 515);
    ctx.lineTo(948, 515);
    ctx.stroke();

    ctx.fillStyle = primary;
    ctx.font = '600 24px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(phone || '0550 12 34 56', 72, 572);

    ctx.fillStyle = secondary;
    ctx.font = `500 24px ${fontStack}`;
    ctx.textAlign = 'right';
    ctx.fillText(city || 'Alger, Algérie', 948, 572);
    ctx.textAlign = 'left';
  } else {
    if (includeQr) {
      drawQrMock(ctx, 435, 165, 150, primary);
      ctx.fillStyle = primary;
      ctx.font = `600 26px ${fontStack}`;
      ctx.textAlign = 'center';
      ctx.fillText(displayCompany, 510, 385);
      ctx.fillStyle = secondary;
      ctx.font = '500 18px "DM Sans", sans-serif';
      ctx.fillText('Scan QR • El Twassol', 510, 422);
    } else {
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(510, 275, 58, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = primary;
      ctx.font = `700 40px ${fontStack}`;
      ctx.textAlign = 'center';
      const initials = displayCompany.slice(0, 2).toUpperCase();
      ctx.fillText(initials, 510, 290);

      ctx.font = `600 30px ${fontStack}`;
      ctx.fillText(displayCompany, 510, 390);

      ctx.fillStyle = secondary;
      ctx.font = '500 20px "DM Sans", sans-serif';
      ctx.fillText('El Twassol • التواصل', 510, 434);
    }
    ctx.textAlign = 'left';
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function InteractiveCardRig({ children, mouseRef, backgroundMode }) {
  const rigRef = useRef();
  const { size } = useThree();
  const isMobile = size.width < 768;

  const offsetX = backgroundMode ? (isMobile ? 0 : 1.35) : 0;
  const offsetY = backgroundMode && isMobile ? 0.55 : 0;
  const scale = backgroundMode && isMobile ? 0.72 : isMobile ? 0.85 : 1;
  const baseRotY = backgroundMode ? (isMobile ? -0.22 : -0.45) : -0.25;

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetRotY =
      baseRotY + mouseRef.current.x * 0.45 + Math.sin(t * 0.55) * 0.14;
    const targetRotX =
      -0.14 + mouseRef.current.y * 0.25 + Math.cos(t * 0.45) * 0.06;

    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      targetRotY,
      delta * 3.5
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      targetRotX,
      delta * 3.5
    );
  });

  return (
    <group
      ref={rigRef}
      position={[offsetX, offsetY, 0]}
      scale={scale}
      rotation={[-0.14, baseRotY, 0.06]}
    >
      {children}
    </group>
  );
}

function ProceduralCardMesh({
  name,
  role,
  company,
  phone,
  city,
  formatId,
  includeQr,
}) {
  const frontTex = useMemo(
    () =>
      createCardTexture({
        side: 'front',
        name,
        role,
        company,
        phone,
        city,
        formatId,
        includeQr,
      }),
    [name, role, company, phone, city, formatId, includeQr]
  );

  const backTex = useMemo(
    () =>
      createCardTexture({
        side: 'back',
        name,
        role,
        company,
        phone,
        city,
        formatId,
        includeQr,
      }),
    [name, role, company, phone, city, formatId, includeQr]
  );

  const isBrillant = formatId === 'brillant-350';
  const isKraft = formatId === 'kraft-300';
  const roughness = isBrillant ? 0.14 : isKraft ? 0.85 : 0.52;
  const edgeColor = isKraft ? '#B89B74' : '#E4E4E7';

  return (
    <group>
      <RoundedBox
        args={[3.4, 2.2, 0.045]}
        radius={0.04}
        smoothness={4}
        castShadow
      >
        <meshStandardMaterial
          color={edgeColor}
          roughness={roughness}
          metalness={0.05}
        />
      </RoundedBox>
      <mesh position={[0, 0, 0.0235]}>
        <planeGeometry args={[3.34, 2.14]} />
        <meshStandardMaterial
          map={frontTex}
          roughness={roughness}
          metalness={isBrillant ? 0.1 : 0.02}
        />
      </mesh>
      <mesh position={[0, 0, -0.0235]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[3.34, 2.14]} />
        <meshStandardMaterial
          map={backTex}
          roughness={roughness}
          metalness={isBrillant ? 0.1 : 0.02}
        />
      </mesh>
    </group>
  );
}

function CustomGLBModel({ url }) {
  const { scene } = useGLTF(url);
  const cloned = useMemo(() => scene.clone(), [scene]);
  return (
    <Center>
      <primitive object={cloned} scale={1.55} />
    </Center>
  );
}

export default function Card3DScene({
  name,
  role,
  company,
  phone,
  city,
  formatId = 'mat-350',
  includeQr = false,
  customModelUrl = null,
  backgroundMode = false,
  className = '',
}) {
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      mouseRef.current.x = (clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
    };
  }, []);

  return (
    <div
      className={
        backgroundMode
          ? `pointer-events-none absolute inset-0 overflow-hidden ${className}`
          : `relative h-[240px] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-[#09090B] dark:border-zinc-800 sm:h-[300px] ${className}`
      }
    >
      <Canvas
        dpr={[1, 2]}
        camera={{
          position: backgroundMode ? [0, 0.2, 4.6] : [0, 0.2, 4.2],
          fov: 38,
        }}
      >
        <color attach="background" args={['#09090B']} />
        <ambientLight intensity={0.4} />
        <spotLight
          position={[5, 6, 5]}
          angle={0.4}
          penumbra={0.9}
          intensity={1.8}
        />
        <pointLight position={[-4, -2, 3]} intensity={0.85} color="#3B82F6" />
        <pointLight position={[3, -3, -2]} intensity={0.5} color="#E4E4E7" />

        <Suspense fallback={null}>
          <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.3}>
            <InteractiveCardRig
              mouseRef={mouseRef}
              backgroundMode={backgroundMode}
            >
              {customModelUrl ? (
                <CustomGLBModel url={customModelUrl} />
              ) : (
                <ProceduralCardMesh
                  name={name}
                  role={role}
                  company={company}
                  phone={phone}
                  city={city}
                  formatId={formatId}
                  includeQr={includeQr}
                />
              )}
            </InteractiveCardRig>
          </Float>
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}

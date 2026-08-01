import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const Earth3D = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    console.log('🚀 Starting Earth3D initialization...');
    console.log('📦 Mount element:', mountRef.current);

    // Get container size based on screen width
    const getSize = () => {
      if (window.innerWidth < 480) return 180;
      if (window.innerWidth < 768) return 200;
      if (window.innerWidth < 1024) return 250;
      return 400;
    };

    const size = getSize();

    // Setup
    const scene = new THREE.Scene();
    console.log('🎬 Scene created');
    
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.z = 2.5;
    console.log('📷 Camera created at position:', camera.position);

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      premultipliedAlpha: false
    });
    renderer.setSize(size, size);
    renderer.setClearColor(0x000000, 0); // Fully transparent
    renderer.domElement.style.background = 'none';
    renderer.domElement.style.borderRadius = '50%';
    renderer.domElement.style.overflow = 'hidden';
    
    console.log('🎨 Renderer created');
    console.log('🖼️ Canvas element:', renderer.domElement);
    console.log('🎨 Canvas background:', renderer.domElement.style.background);
    console.log('⚫ Canvas borderRadius:', renderer.domElement.style.borderRadius);
    
    mountRef.current.appendChild(renderer.domElement);
    console.log('✅ Canvas appended to mount');

    // Lights - Enhanced for better visibility
    scene.add(new THREE.AmbientLight(0x555555)); // Brighter ambient light
    
    const mainLight = new THREE.DirectionalLight(0xffffff, 1.5); // Stronger main light
    mainLight.position.set(5, 3, 5);
    scene.add(mainLight);
    
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.5); // Add fill light
    fillLight.position.set(-5, 0, -5);
    scene.add(fillLight);

    // Load textures
    const loader = new THREE.TextureLoader();
    console.log('🔄 Loading textures...');
    
    const earthMap = loader.load('/textures/planets/earth_atmos_2048.jpg', 
      () => console.log('✅ Earth texture loaded'),
      undefined,
      (err) => console.error('❌ Earth texture error:', err)
    );
    const bumpMap = loader.load('/textures/planets/earth_normal_2048.jpg',
      () => console.log('✅ Bump map loaded'),
      undefined,
      (err) => console.error('❌ Bump map error:', err)
    );
    const specMap = loader.load('/textures/planets/earth_specular_2048.jpg',
      () => console.log('✅ Specular map loaded'),
      undefined,
      (err) => console.error('❌ Specular map error:', err)
    );

    // Create Earth with enhanced material
    const earthGeo = new THREE.SphereGeometry(1, 32, 32);
    const earthMat = new THREE.MeshPhongMaterial({
      map: earthMap,
      bumpMap: bumpMap,
      bumpScale: 0.08, // More pronounced bumps
      specularMap: specMap,
      specular: new THREE.Color(0xaaaaaa), // Brighter specular
      shininess: 15, // More shine
      emissive: new THREE.Color(0x111122), // Slight glow
      emissiveIntensity: 0.2
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    scene.add(earthMesh);
    console.log('🌍 Earth mesh created and added to scene');

    // Clouds
    const cloudMap = loader.load('/textures/planets/earth_clouds_1024.png',
      () => console.log('✅ Cloud texture loaded'),
      undefined,
      (err) => console.error('❌ Cloud texture error:', err)
    );
    const cloudMat = new THREE.MeshPhongMaterial({
      map: cloudMap,
      transparent: true,
      opacity: 0.4,
      depthWrite: false
    });
    const cloudMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.01, 32, 32),
      cloudMat
    );
    earthMesh.add(cloudMesh);
    console.log('☁️ Clouds added to Earth');

    // Animation
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      earthMesh.rotation.y += 0.002;
      cloudMesh.rotation.y += 0.0015;
      renderer.render(scene, camera);
    };
    animate();
    console.log('🎬 Animation started');

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      
      // Remove all canvas elements from mount
      if (mountRef.current) {
        while (mountRef.current.firstChild) {
          mountRef.current.removeChild(mountRef.current.firstChild);
        }
      }
      
      renderer.dispose();
      console.log('🧹 Cleanup: Canvas removed and renderer disposed');
    };
  }, []);

  return (
    <div 
      ref={mountRef}
      style={{
        width: '100%',
        maxWidth: '400px',
        aspectRatio: '1',
        borderRadius: '50%',
        overflow: 'hidden',
        filter: 'drop-shadow(0 0 50px rgba(65, 120, 255, 0.4))',
        margin: '0 auto'
      }}
    />
  );
};

export default Earth3D;

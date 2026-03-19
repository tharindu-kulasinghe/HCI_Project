import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { createTileTexture } from '../utils/textureUtils';


function addPlaceholder(itemGroup, item) {
    
    const size = item.type === 'table' ? 1 : (item.type === 'chair' ? 0.5 : 0.8);
    const height = item.type === 'table' ? 0.6 : (item.type === 'chair' ? 0.45 : 0.75);
    const geo = new THREE.BoxGeometry(size, height, size);
    const mat = new THREE.MeshStandardMaterial({ color: item.color || '#8b5a2b', roughness: 0.8 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = height / 2;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    itemGroup.add(mesh);
}


function CanvasView({ mode, room, items, selectedId, shadingEnabled, onFloorClick, onSelect, onItemDrag, catalogue, showWalls, wallColor }) {
    const mountRef = useRef(null);
    const sceneRef = useRef(new THREE.Scene());
    const cameraRef = useRef(null);
    const rendererRef = useRef(null);
    const controlsRef = useRef(null);
    const itemsGroupRef = useRef(new THREE.Group());
    const floorRef = useRef(null);
    const gridRef = useRef(null);
    const wallBackRef = useRef(null);
    const wallLeftRef = useRef(null);
    const wallRightRef = useRef(null);
    const modelCacheRef = useRef({}); 
    const loaderRef = useRef(null);
    const loadedModelsRef = useRef(new Set()); 

    
    const latestState = useRef({ mode, onFloorClick, onSelect, onItemDrag });
    useEffect(() => {
        latestState.current = { mode, onFloorClick, onSelect, onItemDrag };
    }, [mode, onFloorClick, onSelect, onItemDrag]);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;
        const width = container.clientWidth;
        const height = container.clientHeight;

        
        const scene = sceneRef.current;
        scene.background = new THREE.Color('#f8fafc'); 

        
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        cameraRef.current = camera;

        
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(width, height);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.0;
        mountRef.current.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controlsRef.current = controls;

        
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
        dirLight.position.set(8, 12, 8);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 2048;
        dirLight.shadow.mapSize.height = 2048;
        dirLight.shadow.camera.near = 0.5;
        dirLight.shadow.camera.far = 50;
        dirLight.shadow.camera.left = -15;
        dirLight.shadow.camera.right = 15;
        dirLight.shadow.camera.top = 15;
        dirLight.shadow.camera.bottom = -15;
        dirLight.shadow.bias = -0.0001;
        scene.add(dirLight);

        
        const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.6);
        scene.add(hemiLight);

        const pointLight = new THREE.PointLight(0xffffff, 0.5);
        pointLight.position.set(-5, 5, -5);
        scene.add(pointLight);

        
        const floorGeo = new THREE.PlaneGeometry(1, 1);
        const floorMat = new THREE.MeshStandardMaterial({
            color: 0xe5e7eb,
            roughness: 0.8,
            metalness: 0.1
        });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        floor.name = 'floor';
        scene.add(floor);
        floorRef.current = floor;

        
        const wallMat = new THREE.MeshStandardMaterial({
            color: 0xfafafa,
            roughness: 0.9,
            side: THREE.DoubleSide
        });

        
        const backWallGeo = new THREE.PlaneGeometry(1, 3.5);
        const backWall = new THREE.Mesh(backWallGeo, wallMat);
        backWall.position.set(0, 2, -0.5);
        backWall.receiveShadow = true;
        backWall.name = 'wall';
        scene.add(backWall);
        wallBackRef.current = backWall;

        
        const leftWallGeo = new THREE.PlaneGeometry(1, 3.5);
        const leftWall = new THREE.Mesh(leftWallGeo, wallMat);
        leftWall.rotation.y = Math.PI / 2;
        leftWall.position.set(-0.5, 2, 0);
        leftWall.receiveShadow = true;
        leftWall.name = 'wall';
        scene.add(leftWall);
        wallLeftRef.current = leftWall;

        
        const rightWallGeo = new THREE.PlaneGeometry(1, 3.5);
        const rightWall = new THREE.Mesh(rightWallGeo, wallMat);
        rightWall.rotation.y = -Math.PI / 2;
        rightWall.position.set(0.5, 2, 0);
        rightWall.receiveShadow = true;
        rightWall.name = 'wall';
        scene.add(rightWall);
        wallRightRef.current = rightWall;

        
        scene.add(itemsGroupRef.current);

        
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();
        let isDragging = false;
        let draggedItemId = null;
        let dragStartTime = 0;

        const onPointerDown = (event) => {
            if (latestState.current.mode === '3D') return;

            dragStartTime = Date.now();
            const rect = renderer.domElement.getBoundingClientRect();
            mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

            raycaster.setFromCamera(mouse, camera);

            
            const itemIntersects = raycaster.intersectObjects(itemsGroupRef.current.children, true);
            if (itemIntersects.length > 0) {
                let obj = itemIntersects[0].object;
                while (obj.parent && obj.parent !== itemsGroupRef.current) {
                    obj = obj.parent;
                }
                if (obj.userData && obj.userData.id) {
                    latestState.current.onSelect(obj.userData.id);

                    
                    if (latestState.current.mode === '2D') {
                        isDragging = true;
                        draggedItemId = obj.userData.id;
                        controls.enabled = false; 
                        renderer.domElement.setPointerCapture(event.pointerId);
                    }
                    return;
                }
            }
        };

        const onPointerMove = (event) => {
            if (latestState.current.mode === '3D') return;
            if (!isDragging || !draggedItemId) return;

            const rect = renderer.domElement.getBoundingClientRect();
            mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
            raycaster.setFromCamera(mouse, camera);

            const floorIntersects = raycaster.intersectObject(floorRef.current);
            if (floorIntersects.length > 0) {
                const point = floorIntersects[0].point;
                
                const draggedMesh = itemsGroupRef.current.children.find(c => c.userData.id === draggedItemId);
                if (draggedMesh) {
                    draggedMesh.position.x = point.x;
                    draggedMesh.position.z = point.z;
                }
            }
        };

        const onPointerUp = (event) => {
            if (latestState.current.mode === '3D') return;

            if (isDragging) {
                
                const draggedMesh = itemsGroupRef.current.children.find(c => c.userData.id === draggedItemId);
                if (draggedMesh) {
                    latestState.current.onItemDrag(draggedItemId, draggedMesh.position.x, draggedMesh.position.z);
                }
                isDragging = false;
                draggedItemId = null;
                controls.enabled = true;
                renderer.domElement.releasePointerCapture(event.pointerId);
            } else {
                
                if (Date.now() - dragStartTime < 250) {
                    const rect = renderer.domElement.getBoundingClientRect();
                    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
                    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
                    raycaster.setFromCamera(mouse, camera);

                    const itemIntersects = raycaster.intersectObjects(itemsGroupRef.current.children, true);
                    if (itemIntersects.length === 0) {
                        const floorIntersects = raycaster.intersectObject(floorRef.current);
                        if (floorIntersects.length > 0) {
                            latestState.current.onFloorClick(floorIntersects[0].point);
                        } else {
                            latestState.current.onSelect(null);
                        }
                    }
                }
            }
        };

        renderer.domElement.addEventListener('pointerdown', onPointerDown);
        renderer.domElement.addEventListener('pointermove', onPointerMove);
        renderer.domElement.addEventListener('pointerup', onPointerUp);

        
        const onResize = () => {
            if (!container || !cameraRef.current || !rendererRef.current) return;
            const w = container.clientWidth;
            const h = container.clientHeight;
            if (w === 0 || h === 0) return;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        };

        
        const resizeObserver = new ResizeObserver(() => onResize());
        resizeObserver.observe(container);
        window.addEventListener('resize', onResize);

        
        let animationFrameId;
        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        };
        animate();

        
        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', onResize);
            if (container) {
                resizeObserver.disconnect();
            }
            renderer.domElement.removeEventListener('pointerdown', onPointerDown);
            renderer.domElement.removeEventListener('pointermove', onPointerMove);
            renderer.domElement.removeEventListener('pointerup', onPointerUp);
            if (container && renderer.domElement) {
                container.removeChild(renderer.domElement);
            }

            
            renderer.dispose();

            
            if (sceneRef.current) {
                sceneRef.current.traverse((object) => {
                    if (object.geometry) object.geometry.dispose();
                    if (object.material) {
                        if (Array.isArray(object.material)) {
                            object.material.forEach(m => m.dispose());
                        } else {
                            object.material.dispose();
                        }
                    }
                });
            }

            
            if (floorRef.current) {
                floorRef.current.geometry.dispose();
                floorRef.current.material.map?.dispose();
                floorRef.current.material.dispose();
            }

            
            if (gridRef.current) {
                gridRef.current.material.dispose();
            }

            
            if (wallBackRef.current) {
                wallBackRef.current.geometry.dispose();
                wallBackRef.current.material.dispose();
            }
            if (wallLeftRef.current) {
                wallLeftRef.current.geometry.dispose();
                wallLeftRef.current.material.dispose();
            }
            if (wallRightRef.current) {
                wallRightRef.current.geometry.dispose();
                wallRightRef.current.material.dispose();
            }

            
            Object.values(modelCacheRef.current).forEach(model => {
                model.traverse((child) => {
                    if (child.geometry) child.geometry.dispose();
                    if (child.material) {
                        if (Array.isArray(child.material)) {
                            child.material.forEach(m => {
                                if (m.map) m.map.dispose();
                                m.dispose();
                            });
                        } else {
                            if (child.material.map) child.material.map.dispose();
                            child.material.dispose();
                        }
                    }
                });
            });
            modelCacheRef.current = {};
            loadedModelsRef.current.clear();
        };
    }, []); 

    
    useEffect(() => {
        if (!floorRef.current || !sceneRef.current) return;

        const scene = sceneRef.current;

        
        const floor = floorRef.current;
        floor.geometry.dispose();
        floor.geometry = new THREE.PlaneGeometry(room.width, room.depth);

        
        const tileTexture = createTileTexture(room.color);
        
        tileTexture.repeat.set(room.width, room.depth);

        if (floor.material.map) {
            floor.material.map.dispose();
        }
        floor.material.color.set('#ffffff'); 
        floor.material.map = tileTexture;
        floor.material.needsUpdate = true;

        
        if (gridRef.current) {
            gridRef.current.removeFromParent();
            gridRef.current.dispose();
        }
        const size = Math.max(room.width, room.depth);
        const newGrid = new THREE.GridHelper(size, size * 2);
        newGrid.position.y = 0.01;
        newGrid.material.opacity = mode === '2D' ? 0.2 : 0;
        newGrid.material.transparent = true;
        scene.add(newGrid);
        gridRef.current = newGrid;

        
        const wallHeight = 3.5;
        if (wallBackRef.current) {
            wallBackRef.current.geometry.dispose();
            wallBackRef.current.geometry = new THREE.PlaneGeometry(room.width, wallHeight);
            wallBackRef.current.position.set(0, wallHeight / 2, -room.depth / 2);
            wallBackRef.current.visible = showWalls !== false;
        }
        if (wallLeftRef.current) {
            wallLeftRef.current.geometry.dispose();
            wallLeftRef.current.geometry = new THREE.PlaneGeometry(room.depth, wallHeight);
            wallLeftRef.current.position.set(-room.width / 2, wallHeight / 2, 0);
            wallLeftRef.current.visible = showWalls !== false;
        }
        if (wallRightRef.current) {
            wallRightRef.current.geometry.dispose();
            wallRightRef.current.geometry = new THREE.PlaneGeometry(room.depth, wallHeight);
            wallRightRef.current.position.set(room.width / 2, wallHeight / 2, 0);
            wallRightRef.current.visible = showWalls !== false;
            if (wallColor) {
                wallRightRef.current.material.color.set(wallColor);
            }
        }

        
        if (wallBackRef.current && wallColor) {
            wallBackRef.current.material.color.set(wallColor);
        }
        if (wallLeftRef.current && wallColor) {
            wallLeftRef.current.material.color.set(wallColor);
        }
        if (wallRightRef.current && wallColor) {
            wallRightRef.current.material.color.set(wallColor);
        }

        
        if (cameraRef.current && controlsRef.current) {
            const camera = cameraRef.current;
            const controls = controlsRef.current;
            if (mode === '2D') {
                
                camera.position.set(0, 15, 0);
                camera.lookAt(0, 0, 0);
                controls.minPolarAngle = 0; 
                controls.maxPolarAngle = 0; 
                controls.enableRotate = false;
                
                camera.fov = 50;
                camera.updateProjectionMatrix();
            } else {
                camera.position.set(room.width * 0.6, 5, room.depth * 0.8);
                controls.minPolarAngle = 0.1;
                controls.maxPolarAngle = Math.PI / 2 - 0.1;
                controls.enableRotate = true;
                controls.maxDistance = 20;
                controls.minDistance = 2;
            }
            controls.target.set(0, 0, 0);
            controls.update();
        }

    }, [mode, room, showWalls, wallColor]); 

    
    useEffect(() => {
        if (!sceneRef.current) return;

        const group = itemsGroupRef.current;

        
        if (!loaderRef.current) {
            loaderRef.current = new GLTFLoader();
        }
        const loader = loaderRef.current;

        
        while (group.children.length > 0) {
            const child = group.children[0];
            
            child.traverse((obj) => {
                if (obj.geometry) obj.geometry.dispose();
                if (obj.material) {
                    if (Array.isArray(obj.material)) {
                        obj.material.forEach(m => m.dispose());
                    } else {
                        obj.material.dispose();
                    }
                }
            });
            group.remove(child);
        }

        
        items.forEach(item => {
            const itemGroup = new THREE.Group();
            itemGroup.position.set(item.x, 0, item.z);
            itemGroup.rotation.y = item.rotation * (Math.PI / 180);
            itemGroup.scale.set(item.scale, item.scale, item.scale);
            itemGroup.userData = { id: item.id };

            
            const modelPath = item.modelPath;

            
            if (modelPath && typeof modelPath === 'string' && modelPath.length > 0) {
                if (modelCacheRef.current[modelPath]) {
                    
                    const clonedModel = modelCacheRef.current[modelPath].clone();
                    itemGroup.add(clonedModel);
                } else if (!loadedModelsRef.current.has(modelPath)) {
                    
                    loadedModelsRef.current.add(modelPath);

                    
                    loader.load(
                        modelPath,
                        (gltf) => {
                            const model = gltf.scene;

                            
                            const box = new THREE.Box3().setFromObject(model);
                            const height = box.max.y - box.min.y;
                            const yOffset = box.min.y; 

                            
                            model.position.x = -(box.max.x + box.min.x) / 2;
                            model.position.y = -yOffset; 
                            model.position.z = -(box.max.z + box.min.z) / 2;

                            
                            model.traverse((child) => {
                                if (child.isMesh) {
                                    child.castShadow = true;
                                    child.receiveShadow = true;
                                }
                            });
                            modelCacheRef.current[modelPath] = model;

                            
                            const targetGroup = group.children.find(c => c.userData.id === item.id);
                            if (targetGroup) {
                                
                                while (targetGroup.children.length > 0) {
                                    const child = targetGroup.children[0];
                                    if (child.geometry) child.geometry.dispose();
                                    if (child.material) child.material.dispose();
                                    targetGroup.remove(child);
                                }
                                
                                targetGroup.add(model.clone());
                            }
                        },
                        undefined,
                        (error) => {
                            console.error('Error loading model:', error);
                            loadedModelsRef.current.delete(modelPath);
                        }
                    );
                    
                    addPlaceholder(itemGroup, item);
                } else {
                    
                    addPlaceholder(itemGroup, item);
                }
            } else {
                
                addPlaceholder(itemGroup, item);
            }

            
            if (item.id === selectedId) {
                const ringGeo = new THREE.RingGeometry(0.8, 0.9, 32);
                const ringMat = new THREE.MeshBasicMaterial({ color: '#3b82f6', side: THREE.DoubleSide });
                const ring = new THREE.Mesh(ringGeo, ringMat);
                ring.rotation.x = -Math.PI / 2;
                ring.position.y = 0.02;
                itemGroup.add(ring);
            }

            group.add(itemGroup);
        });

    }, [items, selectedId, shadingEnabled]);

    return <div ref={mountRef} className="absolute inset-0 cursor-crosshair" />;
}

export default CanvasView;

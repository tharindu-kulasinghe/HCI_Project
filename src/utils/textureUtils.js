import * as THREE from 'three';


const textureCache = new Map();

export function createTileTexture(baseColor) {
    
    if (textureCache.has(baseColor)) {
        return textureCache.get(baseColor);
    }

    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, 256, 256);

    
    ctx.strokeStyle = '#9ca3af'; 
    ctx.lineWidth = 4;
    ctx.strokeRect(0, 0, 256, 256);

    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(256, 0);
    ctx.lineTo(0, 256);
    ctx.fill();

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.anisotropy = 4; 

    
    textureCache.set(baseColor, texture);
    return texture;
}


export function clearTextureCache() {
    textureCache.forEach(texture => texture.dispose());
    textureCache.clear();
}

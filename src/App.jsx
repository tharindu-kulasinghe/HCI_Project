import React, { useState, useEffect, useCallback } from 'react';
import CanvasView from './components/CanvasView';
import SetupPage from './pages/SetupPage';
import Design2DPage from './pages/Design2DPage';
import Design3DPage from './pages/Design3DPage';

export default function App() {
  const STORAGE_KEY = 'hci-furniture-designer-v1';

  const [step, setStep] = useState(1);

  const [room, setRoom] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        return data.room || { width: 8, depth: 6, color: '#e5e7eb', showWalls: true, wallColor: '#fafafa' };
      }
    } catch { }
    return { width: 8, depth: 6, color: '#e5e7eb', showWalls: true, wallColor: '#fafafa' };
  });

  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        return data.items || [];
      }
    } catch { }
    return [];
  });

  const [selectedId, setSelectedId] = useState(null);
  const [savedDesigns, setSavedDesigns] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        return data.savedDesigns || [];
      }
    } catch { }
    return [];
  });
  const [activeCategory, setActiveCategory] = useState(null);
  const [shadingEnabled, setShadingEnabled] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        return data.shadingEnabled ?? true;
      }
    } catch { }
    return true;
  });

  useEffect(() => {
    const data = {
      room,
      items,
      savedDesigns,
      shadingEnabled
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [room, items, savedDesigns, shadingEnabled]);

  const generateId = useCallback(() => {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return Math.random().toString(36).substr(2, 9);
  }, []);

  const addItem = useCallback((preset) => {
    const newItem = {
      id: generateId(),
      type: preset.type,
      name: preset.name,
      modelPath: preset.modelPath,
      x: 0,
      z: 0,
      rotation: 0,
      scale: preset.scale,
      color: preset.color,
      price: preset.price
    };
    setItems(prevItems => [...prevItems, newItem]);
    setSelectedId(newItem.id);
  }, [generateId]);

  const updateItem = useCallback((id, updates) => {
    setItems(prevItems => prevItems.map(item => item.id === id ? { ...item, ...updates } : item));
  }, []);

  const deleteItem = useCallback((id) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
    setSelectedId(prevId => prevId === id ? null : prevId);
  }, []);

  const handleFloorClick = useCallback((point) => {
    if (step === 2 && selectedId) {
      updateItem(selectedId, { x: point.x, z: point.z });
    } else {
      setSelectedId(null);
    }
  }, [step, selectedId, updateItem]);

  const saveDesign = useCallback(() => {
    const name = window.prompt('Enter a name for this design:', `Design ${savedDesigns.length + 1}`);
    if (!name) return;

    const design = {
      id: generateId(),
      name,
      room,
      items,
      shadingEnabled,
      savedAt: new Date().toISOString(),
    };

    setSavedDesigns(prev => [...prev, design]);
    alert('Design saved successfully!');
  }, [savedDesigns, room, items, shadingEnabled, generateId]);

  const loadDesign = useCallback((design) => {
    setRoom(design.room);
    setItems(design.items);
    setShadingEnabled(design.shadingEnabled ?? true);
    setSelectedId(null);
    setStep(2);
  }, []);

  if (step === 1) {
    return (
      <SetupPage
        room={room}
        setRoom={setRoom}
        savedDesigns={savedDesigns}
        onContinue={() => setStep(2)}
        onLoadDesign={loadDesign}
      />
    );
  }

  const selectedItem = items.find(i => i.id === selectedId);

  return (
    <div className="h-screen w-full relative overflow-hidden bg-gray-100 font-sans text-gray-800 flex flex-col">
      <div className="absolute inset-0 z-0">
        <CanvasView
          mode={step === 2 ? '2D' : '3D'}
          room={room}
          items={items}
          selectedId={selectedId}
          shadingEnabled={shadingEnabled}
          onFloorClick={handleFloorClick}
          onSelect={setSelectedId}
          onItemDrag={(id, x, z) => updateItem(id, { x, z })}
          showWalls={room.showWalls}
          wallColor={room.wallColor}
        />
      </div>

      {step === 2 && (
        <Design2DPage
          room={room}
          items={items}
          selectedId={selectedId}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          onBack={() => setStep(1)}
          onSave={saveDesign}
          onView3D={() => { setStep(3); setSelectedId(null); }}
          onDeleteItem={deleteItem}
          onUpdateItem={updateItem}
          onAddItem={addItem}
        />
      )}

      {step === 3 && (
        <Design3DPage onBack={() => setStep(2)} items={items} />
      )}
    </div>
  );
}

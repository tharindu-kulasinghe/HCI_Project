import React from 'react';
import { ArrowRight, FolderOpen } from 'lucide-react';

export default function SetupPage({ room, setRoom, savedDesigns, onContinue, onLoadDesign }) {
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center font-sans p-4 relative">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg">
                <div className="flex items-center gap-3 mb-6 border-b pb-4">
                    <h1 className="text-2xl font-bold text-gray-800">Room Specifications</h1>
                </div>

                <p className="text-gray-500 text-sm mb-6">Set up your room dimensions before adding furniture. You can return here to change it later.</p>

                <div className="space-y-6">
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <div className="flex justify-between text-sm font-semibold text-gray-700 mb-2">
                            <span>Room Width (feet)</span>
                            <span className="text-blue-600 bg-blue-100 px-2 py-0.5 rounded">{Math.round(room.width * 3.28084)}ft</span>
                        </div>
                        <input
                            type="range"
                            min="4"
                            max="20"
                            value={room.width}
                            onChange={(e) => setRoom(prev => ({ ...prev, width: parseFloat(e.target.value) }))}
                            className="w-full accent-blue-600 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <div className="flex justify-between text-sm font-semibold text-gray-700 mb-2">
                            <span>Room Depth (feet)</span>
                            <span className="text-blue-600 bg-blue-100 px-2 py-0.5 rounded">{Math.round(room.depth * 3.28084)}ft</span>
                        </div>
                        <input
                            type="range"
                            min="4"
                            max="20"
                            value={room.depth}
                            onChange={(e) => setRoom(prev => ({ ...prev, depth: parseFloat(e.target.value) }))}
                            className="w-full accent-blue-600 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <span className="text-sm font-semibold text-gray-700 block mb-2">Floor Tile Color</span>
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <input
                                    type="color"
                                    value={room.color}
                                    onChange={(e) => setRoom(prev => ({ ...prev, color: e.target.value }))}
                                    className="w-12 h-12 rounded cursor-pointer border-2 border-gray-300 p-0.5"
                                    style={{ WebkitAppearance: 'menulist' }}
                                />
                            </div>
                            <input
                                type="text"
                                value={room.color}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) {
                                        setRoom(prev => ({ ...prev, color: val }));
                                    }
                                }}
                                className="w-24 px-2 py-1 text-sm border text-black border-gray-300 rounded"
                                placeholder="#e5e7eb"
                            />
                            <span className="text-xs text-gray-500 uppercase">{room.color}</span>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <span className="text-sm font-semibold text-gray-700 block mb-3">Walls</span>
                        <div className="flex gap-4 mb-3">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="walls"
                                    checked={room.showWalls === true}
                                    onChange={() => setRoom(prev => ({ ...prev, showWalls: true }))}
                                    className="w-4 h-4 text-blue-600"
                                />
                                <span className="text-sm text-gray-600">With Walls</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="walls"
                                    checked={room.showWalls === false}
                                    onChange={() => setRoom(prev => ({ ...prev, showWalls: false }))}
                                    className="w-4 h-4 text-blue-600 "
                                />
                                <span className="text-sm text-gray-600">Without Walls</span>
                            </label>
                        </div>
                        {room.showWalls && (
                            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-200">
                                <span className="text-sm font-semibold text-gray-700">Wall Color</span>
                                <div className="relative">
                                    <input
                                        type="color"
                                        value={room.wallColor || '#fafafa'}
                                        onChange={(e) => setRoom(prev => ({ ...prev, wallColor: e.target.value }))}
                                        className="w-10 h-10 rounded cursor-pointer  border-2 border-gray-300 p-0.5"
                                        style={{ WebkitAppearance: 'menulist' }}
                                    />
                                </div>
                                <input
                                    type="text"
                                    value={room.wallColor || '#fafafa'}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) {
                                            setRoom(prev => ({ ...prev, wallColor: val }));
                                        }
                                    }}
                                    className="w-24 px-2 py-1 text-black text-sm border border-gray-300 rounded"
                                    placeholder="#fafafa"
                                />
                                <span className="text-xs text-gray-500 uppercase">{room.wallColor || '#fafafa'}</span>
                            </div>
                        )}
                    </div>
                </div>

                <button onClick={onContinue} className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2 shadow-md hover:shadow-lg">
                    Continue to 2D Design <ArrowRight size={20} />
                </button>

                {savedDesigns.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <h3 className="text-sm font-bold text-gray-500 uppercase mb-3">Or Load Saved Design</h3>
                        <div className="space-y-2">
                            {savedDesigns.map((d) => (
                                <button
                                    key={d.id}
                                    onClick={() => onLoadDesign(d)}
                                    className="w-full text-left p-3 text-sm bg-white border border-gray-200 rounded-lg hover:border-blue-500 hover:text-blue-600 transition flex items-center justify-between"
                                >
                                    <span className="flex items-center gap-2"><FolderOpen size={16} className="text-blue-400" /> {d.name}</span>
                                    <span className="text-xs text-gray-400">{d.items.length} items</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

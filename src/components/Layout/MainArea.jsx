import React from 'react';
import './MainArea.css';
import FieldCard from '../../features/Visuals/FieldCard';

import ancientWell from '../../assets/images/ancient_well.svg';
import mountainVegetation from '../../assets/images/mountain_vegetation.svg';
import templeLion from '../../assets/images/temple_lion.svg';

const sampleNodes = [
    { id: 1, title: '古井遺址', dimension: '空間結構', description: '村落中心百年古井，承載集體記憶', image: ancientWell },
    { id: 2, title: '山坡植被', dimension: '生態環境', description: '東面山坡原生植被分佈調查紀錄', image: mountainVegetation },
    { id: 3, title: '石獅守護', dimension: '口述歷史', description: '廟宇前石獅的歷史淵源與民間傳說', image: templeLion },
];

const MainArea = ({ selectedImage, onCloseImage }) => {
    return (
        <main className="main-area-container geometric-container">
            <h2>觀測節點</h2>
            <div className="silver-gradient-line"></div>

            <div className="field-cards-grid">
                {sampleNodes.map(node => (
                    <FieldCard key={node.id} node={node} />
                ))}
            </div>

            {selectedImage && (
                <div className="image-viewer-overlay" onClick={onCloseImage}>
                    <div className="image-viewer-content" onClick={e => e.stopPropagation()}>
                        <button className="image-viewer-close" onClick={onCloseImage} title="關閉">✕</button>
                        <img src={selectedImage.src} alt={selectedImage.label} />
                        <span className="image-viewer-label">{selectedImage.label}</span>
                    </div>
                </div>
            )}
        </main>
    );
};

export default MainArea;

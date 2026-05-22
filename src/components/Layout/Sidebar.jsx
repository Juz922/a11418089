import React, { useState } from 'react';
import './Sidebar.css';
import DimensionFilter from '../../features/Filters/DimensionFilter';

import ancientWell from '../../assets/images/ancient_well.svg';
import mountainVegetation from '../../assets/images/mountain_vegetation.svg';
import templeLion from '../../assets/images/temple_lion.svg';

const Sidebar = ({ onSelectImage }) => {
    const [filters, setFilters] = useState({
        space: true,
        ecology: true,
        history: false
    });

    const toggleFilter = (key) => {
        setFilters(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <aside className="sidebar-container geometric-container">
            <div className="sidebar-header">
                <h3>範疇控制</h3>
                <div className="silver-gradient-line"></div>
            </div>

            <div className="sidebar-section">
                <h4>勘查維度</h4>
                <DimensionFilter
                    filters={filters}
                    onToggle={toggleFilter}
                    onSelectImage={onSelectImage}
                />
            </div>

            <div className="sidebar-section">
                <h4>色彩/材質濾網</h4>
                <div className="matrix-grid">
                    <div className="matrix-cell" title="空間結構">
                        <img src={ancientWell} alt="空間結構" />
                    </div>
                    <div className="matrix-cell" title="生態環境">
                        <img src={mountainVegetation} alt="生態環境" />
                    </div>
                    <div className="matrix-cell" title="口述歷史">
                        <img src={templeLion} alt="口述歷史" />
                    </div>
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="matrix-cell" title={`濾網模組 ${i + 4}`}></div>
                    ))}
                </div>
            </div>

            <div className="sidebar-footer">
                <p>系統版本 v1.0.4</p>
                <p>幾何網格系統已啟動</p>
            </div>
        </aside>
    );
};

export default Sidebar;

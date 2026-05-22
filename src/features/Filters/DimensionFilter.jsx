import React from 'react';

import ancientWell from '../../assets/images/ancient_well.svg';
import mountainVegetation from '../../assets/images/mountain_vegetation.svg';
import templeLion from '../../assets/images/temple_lion.svg';

const imageMap = {
    space: { src: ancientWell, label: '空間結構' },
    ecology: { src: mountainVegetation, label: '生態環境' },
    history: { src: templeLion, label: '口述歷史' },
};

const DimensionFilter = ({ filters, onToggle, onSelectImage }) => {
    const handleViewImage = (key) => {
        const img = imageMap[key];
        if (img && onSelectImage) {
            onSelectImage(img);
        }
    };

    return (
        <div className="filter-group">
            {Object.entries(imageMap).map(([key, { label }]) => (
                <div key={key} className="filter-item">
                    <label className="filter-item-left">
                        <input
                            type="checkbox"
                            checked={filters[key]}
                            onChange={() => onToggle(key)}
                        />
                        {label}
                    </label>
                    <button
                        className="filter-view-btn"
                        onClick={() => handleViewImage(key)}
                        title={`查看${label}圖片`}
                    >
                        查看圖片
                    </button>
                </div>
            ))}
        </div>
    );
};

export default DimensionFilter;

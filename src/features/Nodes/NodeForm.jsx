import React, { useState } from 'react';
import './NodeForm.css';

const NodeForm = ({ onAdd }) => {
    const [title, setTitle] = useState('');
    const [dimension, setDimension] = useState('空間結構');
    const [description, setDescription] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd && onAdd({ title, dimension, description });
        setTitle('');
        setDescription('');
    };

    return (
        <div className="node-form-container geometric-container">
            <h3>新增觀測節點</h3>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="節點名稱"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />
                <select value={dimension} onChange={e => setDimension(e.target.value)}>
                    <option value="空間結構">空間結構</option>
                    <option value="生態環境">生態環境</option>
                    <option value="口述歷史">口述歷史</option>
                </select>
                <textarea
                    placeholder="觀測描述"
                    rows={3}
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                />
                <button type="submit">新增節點</button>
            </form>
        </div>
    );
};

export default NodeForm;

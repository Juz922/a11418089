import React, { useState } from 'react';
import './App.css';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import MainArea from './components/Layout/MainArea';

function App() {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <div className="app-layout">
            <div className="app-header-area">
                <Header />
            </div>
            <Sidebar onSelectImage={setSelectedImage} />
            <MainArea selectedImage={selectedImage} onCloseImage={() => setSelectedImage(null)} />
        </div>
    );
}

export default App;

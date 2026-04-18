import React from 'react';
import { Container } from 'react-bootstrap';
import Nvbar from './Components/Nvbar';
import Hro from './Components/Hro';
import Lib from './Components/Lib';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      {/* 1. Background Glow Layers */}
      <div className="bg-glow top-right"></div>
      <div className="bg-glow bottom-left"></div>

      <Nvbar />
      
      <Container fluid className="px-0 px-md-4">
        <main className="main-content-wrapper">
          <Hro />
          <Lib />
        </main>
      </Container>

      <footer className="text-center py-5 text-muted">
        <p>© 2026 CYBORG GAMING CO. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}

export default App;
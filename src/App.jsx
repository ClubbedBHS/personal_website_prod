import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import styles from './App.module.less';
import ImageStrip from './components/imageStrip/imageStrip';
import Navbar from './components/navbar/navbar';
import Intro from './pages/Intro/Intro';
import Education from './pages/Education/Education';
import Experience from './pages/Experience/Experience';
import Projects from './pages/Projects/Projects';


function App() {
  const [shouldSlideOut, setShouldSlideOut] = useState(false);
  const [onIntro, setOnIntro] = useState(false);
  const navigate = useNavigate();

  const totalStrips = 5;

  const handleExploreClick = () => {
    setShouldSlideOut(true);
  };

  const handleTransitionEnd = () => {
    if (shouldSlideOut) {
      setOnIntro(true);
      setShouldSlideOut(false);
    }
  };

  useEffect(() => {
    if (onIntro) {
      navigate('/intro');
    }
    setOnIntro(false);
  }, [onIntro, navigate]);

  return (
    <>
      <Routes>
        <Route path="/" element={
          <div className={styles.image_strip_app} onTransitionEnd={handleTransitionEnd}>
            {Array.from({ length: totalStrips }).map((_, i) => (
              <ImageStrip 
                key={i} 
                stripNumber={i + 1} 
                totalStrips={totalStrips}
                onExploreClick={handleExploreClick}
                shouldSlideOut={shouldSlideOut}
              />
            ))}
          </div>
        } />
        <Route path="/intro" element={<><Navbar /> <Intro /></>} />
        <Route path="/education" element={<><Navbar /> <Education /></>} />
        <Route path="/experience" element={<><Navbar /> <Experience /></>} />
        <Route path="/projects" element={<><Navbar /> <Projects /></>} />
      </Routes>
    </>
  );
}

export default App;
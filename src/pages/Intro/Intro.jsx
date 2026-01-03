import CardGrid from '../../components/cardGrid/cardGrid';
import Card from '../../components/card/card';
import styles from './Intro.module.less';
import { useState, useEffect, useRef } from 'react';

// Importing data
import educationData from '../../data/educationData';
import projData from '../../data/projData';
import expData from '../../data/expData';
// Importing components
import ProfileWidget from '../../components/widgets/profile/profile';
import EducationSummary from '../../components/widgets/edu/eduSchool';
import ProjectImageWidget from '../../components/widgets/proj/projImg';
import ExperienceSummary from '../../components/widgets/exp/expD';
import ExperienceConcise from '../../components/widgets/exp/expC'; 

const Intro = () => {

  const normalCardRef = useRef(null);
  const [wideCardStyle, setWideCardStyle] = useState({});

  // Prepare data for widgets
  const latestEducation = educationData[0];
  const NFLS = educationData.find(item => item.id === 1);
  const proj_levis = projData.find(item => item.id === 3);
  const proj_odyssey = projData.find(item => item.id === 2);
  const proj_diver = projData.find(item => item.id === 4);
  const exp_CNN = expData.find(item => item.id === 1);
  const exp_land = expData.find(item => item.id === 2);
  const exp_grader = expData.find(item => item.id === 3);
  const exp_comService = expData.find(item => item.id === 4);

  // Calculate wide card size based on the normal card size
  useEffect(() => {
    if (normalCardRef.current) {
      const cardWidth = normalCardRef.current.clientWidth;
      const cardHeight = normalCardRef.current.clientHeight;
      console.log('size:', cardWidth, 'x', cardHeight);
      const gap = 24;
      setWideCardStyle({
        width: `${2 * cardWidth + gap}px`,
        height: `${cardHeight}px`
    });
      console.log('size_big:', 2 * cardWidth + gap, 'x', cardWidth);
    }
  }, []);
  
  return (
    <div className={styles.background}>
    <div className={styles.introPage}>
      <CardGrid columns={4}>
        <Card isWide ={true} style={wideCardStyle} className={styles.wideCard}>
          <ProfileWidget />
        </Card>
        <Card>
          <EducationSummary education={latestEducation}/>
        </Card>
        <Card>
          <EducationSummary education={NFLS}/>
        </Card>
      </CardGrid>

      <CardGrid columns={4}>
        <Card ref={normalCardRef}>
          <ExperienceConcise experience={exp_comService}/>
        </Card>
        <Card>
          <ExperienceSummary experience={exp_land}/>
        </Card>
        <Card>
          <ExperienceSummary experience={exp_CNN}/>
        </Card>
        <Card>
          <ProjectImageWidget project={proj_diver}/>
        </Card>
      </CardGrid>

      <CardGrid columns={4}>
        <Card>
          <ExperienceConcise experience={exp_grader}/>
        </Card>
        <Card>
          <ProjectImageWidget project={proj_odyssey}/>
        </Card>
        <Card>
          <ProjectImageWidget project={proj_levis}/>
        </Card>
      </CardGrid>

    </div>
    </div>
  );
};

export default Intro;
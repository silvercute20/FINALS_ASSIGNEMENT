import BioContent from '../components/BioContent.tsx';
import Experience from '../components/Experience.tsx';
import Skills from '../components/Skills.tsx';

const About = () => {
  return (
    <div className="page-about">
      <BioContent />
      <Experience />
      <Skills />
    </div>
  );
};

export default About;

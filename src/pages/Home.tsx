import Hero from '../components/Hero.tsx';
import Features from '../components/Features.tsx';
import RecentWork from '../components/RecentWork.tsx';

const Home = () => {
  return (
    <div className="page-home">
      <Hero />
      <Features />
      <RecentWork />
    </div>
  );
};

export default Home;

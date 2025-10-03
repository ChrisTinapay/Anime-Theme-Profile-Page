import Header from "./components/Header/Header";
import StatBlock from "./components/StatBlock/StatBlock";
import Bio from "./components/Bio/Bio";

const aBio = "Minaria Adora, a 22-year-old with a rebellious spirit and a heart of gold, navigates the gritty streets of sa marikina lang banda. As a member of the notorious Tokyo Manji Gang, she balances her life between thrilling gang escapades and her passion for motorbikes. Known for her fierce loyalty and quick wit, Minaria is a force to be reckoned with. Her striking appearance, marked by her vibrant pink hair and piercing eyes, mirrors her bold personality. Beneath her tough exterior lies a compassionate soul. Minaria's journey is one of self-discovery, friendship, and the pursuit of freedom in a world that often tries to confine her.";

const App = () => {
  return (
    <>
    <div className="min-h-screen bg-slate-900 text-white p-4">
      <Header />
        <div className="bg-slate-800 rounded-lg shadow-xl p-6 mt-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center text-white">Character Stats</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatBlock label="Strength" value="Siya po" />
          <StatBlock label="Weakness" value="Siya pa rin huhu" />
          <StatBlock label="Health" value="is wealth" />
          <StatBlock label="Hobby" value="Motorbike" />
          <StatBlock label="Gang" value="Tokyo Manji Gang" />
          <StatBlock label="Yokai" value="Turbo Granny" />
        </div>
         <Bio text={aBio} />
      </div>
      </div>
    </>
  );
};
export default App;

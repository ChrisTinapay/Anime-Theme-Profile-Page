const StatBlock = ({ label, value }) => {
  return (
    <>
      <div className="flex items-center justify-between bg-slate-200 p-3 rounded-lg ">
        <span className="text-pink-800">{label}</span>
        <span className="text-black">{value}</span>
      </div>
    </>
  );
};

export default StatBlock;

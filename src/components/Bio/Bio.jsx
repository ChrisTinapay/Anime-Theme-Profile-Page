const Bio = ({ text }) => {
    return (
        <>
           <div className="bg-slate-800 p-6 rounded-lg shadow-md mt-6">
      
      {/* Heading for the bio section */}
      <h2 className="text-white text-2xl font-semibold mb-4 border-b-2 border-pink-400 pb-2">
        A Star? A Gang Member? A Biker? ohh, just a girl...
      </h2>
      
      {/* Paragraph for the character's backstory/description */}
      <p className="text-slate-300 text-lg leading-relaxed">
        {text}
      </p>
    </div>
        </>
    )
}

export default Bio;
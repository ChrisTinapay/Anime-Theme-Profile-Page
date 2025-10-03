const Header = () => {
    return (
    <>
        <header className="bg-pink-400 p-4 flex justify-between items-center "> 
        <img src="src\assets\minaria.png" alt="" 
        className="h-50 w-50 rounded-full border-4 border-white object-cover transform hover:scale-105 transition duration-300" />
        <h1 className="text-white text-4xl font-bold text-xl, text-slate-400">
                Minaria Adora
            </h1>
        </header>
    </>
    )
}

export default Header;
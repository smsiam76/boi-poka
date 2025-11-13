// import bannerImg from '../../../public'
const Banner = () => {
    return (
        <div className="hero mb-12">
            <div className="hero-content flex-col lg:flex-row-reverse w-full bg-base-200 px-28 py-16">
                <figure className="">
                    <img
                    src="https://i.ibb.co.com/tYSWRfG/catcherrye-edited-1-800x.png"
                    className="max-w-sm rounded-lg shadow-2xl w-3/4"
                />
                </figure>
                <div className="flex-1">
                    <h1 className="text-6xl font-bold mb-12">Books to freshen up <br></br> your bookshelf</h1>
                    
                    <button className="bg-[#23BE0A] rounded-lg px-7 py-5 text-xl text-white font-bold cursor-pointer">View The List</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;
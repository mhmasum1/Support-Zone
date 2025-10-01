import React from 'react';

const Hero = ({ inproggesCount, resolveCount }) => {
    return (
        <div className='flex flex-col gap-5 md:flex-row justify-between max-w-[1440px] mx-auto pt-10 p-3  bg-gray-100'>
            <div className="relative rounded-xl h-[250px] w-full md:w-[48%] flex flex-col justify-center items-center text-white overflow-hidden
                  bg-gradient-to-r from-[#5740e7] to-[#9a88f7]">
                <div
                    className="absolute left-0 top-0 bottom-0 w-1/2 
                 bg-[url('/vector1.png')] bg-cover bg-no-repeat"
                ></div>
                <div
                    className="absolute right-0 top-0 bottom-0 w-1/2 
                 bg-[url('/vector1.png')] bg-cover bg-no-repeat scale-x-[-1]"
                ></div>
                <div className="relative z-10 flex flex-col justify-center items-center">
                    <h2 className="text-3xl font-semibold">In Progress</h2>
                    <span className="text-3xl">{inproggesCount}</span>
                </div>
            </div>
            <div className="relative rounded-xl h-[250px] w-full md:w-[48%] flex flex-col justify-center items-center text-white overflow-hidden
                  bg-gradient-to-r from-[#0B5E06] to-[#a4e4a1]">
                <div
                    className="absolute left-0 top-0 bottom-0 w-1/2 
                 bg-[url('/vector1.png')] bg-cover bg-no-repeat "
                ></div>
                <div
                    className="absolute right-0 top-0 bottom-0 w-1/2 
                 bg-[url('/vector1.png')] bg-cover bg-no-repeat scale-x-[-1]"
                ></div>
                <div className="relative z-10 flex flex-col justify-center items-center h-full">
                    <h2 className="text-3xl font-semibold">Resolved</h2>
                    <span className="text-3xl">{resolveCount}</span>
                </div>
            </div>
        </div>

    );
};

export default Hero;
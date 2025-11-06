import React from "react";

function Hero() {

    return (
        <>
            <nav class="flex items-center bg-red-950 justify-between h-[10vh] px-10 ">
                <h1 class="font-bold text-white italic text-3xl">My First App</h1>
                <ul class="flex gap-[40px] ">
                    <li><a class="text-white text-md font-semibold italic" href="">Bukunmi</a></li>
                    <li><a class="text-white text-md font-semibold italic" href="">Ayomide</a></li>
                    <li><a class="text-white text-md font-semibold italic" href="">Ademilola</a></li>
                    <li><a class="text-white text-md font-semibold italic" href="">Adam</a></li>
                    <li><a class="text-white text-md font-semibold italic" href="">Anu</a></li>
                </ul>
            </nav>

            <div className="h-[90vh] bg-[url(/src/assets/header-bg.png)] bg-no-repeat bg-center bg-cover">
                <h1 className="font-bold text-black text-9xl px-10 py-30 italic text-center">Welcome to the <br /> First React Class </h1>
                <p className="mt-5 font-light text-1xl px-10 text-black italic">Learn More.....</p>
            </div>
        </>
    )
}
export default Hero;
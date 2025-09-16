import { ReactTyped } from "react-typed";

export default function Hero() {
  return (
    <div className="text-white">
      <div className="h-screen mx-w-[800px] w-full mx-auto flex flex-col text-center justify-center gap-2 mt-[-96px]">
        <p className="uppercase text-[#00df9a] sm:text-2xl font-bold">
          growing with data analytics
        </p>
        <h1 className="md:text-7xl sm:text-6xl sm:py-2 text-4xl font-extrabold ">
          Grow with Data.
        </h1>
        <div className="flex justify-center">
          <p className="md:text-4xl sm:text-3xl text-xl font-bold">
            Fast, Flexible Financing for
          </p>
          <ReactTyped
            className="md:text-4xl sm:text-3xl text-xl font-bold items-center pl-2 text-gray-500"
            strings={["BTB", "BTC", "SASS"]}
            typeSpeed={120}
            backSpeed={140}
            loop
          />
        </div>
        <p className="md:text-2xl text-xl font-medium text-gray-500 md:py-3 ">
          Moniter your Data analytics to increse revenue for BTB, BTC & SASS
          platforms.
        </p>
        <button className="bg-[#00df9a] w-[200px] mx-auto my-7 px-12 py-3 rounded-md text-[#000300]">
          Get Started
        </button>
      </div>
    </div>
  );
}

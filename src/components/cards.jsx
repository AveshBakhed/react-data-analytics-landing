import double from "../assets/double.png";
import single from "../assets/single.png";
import triple from "../assets/triple.png";

export default function Cards() {
  return (
    <div className="w-full py-[10rem] px-4 bg-white">
      <div className="max-w-[1240px] mx-auto grid md:grid-cols-3 gap-8 ">
        <div
          className="w-full shadow-xl flex flex-col rounded-lg p-4 my-4 
                    hover:scale-105 duration-300"
        >
          <img className="w-20 mx-auto mt-[-3rem]  " src={double} />
          <h2 className="font-bold py-3 text-2xl text-center">Two User</h2>
          <p className="text-4xl font-black text-center py-4">$250</p>
          <div className="text-center font-medium mt-8">
            <p className="border-b mx-8 py-2 border-gray-300">TGB Storage</p>
            <p className="border-b mx-8 py-2 border-gray-300">2 Granted User</p>
            <p className="border-b mx-8 py-2 border-gray-300">
              Send upto 3-4TB
            </p>
          </div>
          <button className="bg-[#00df9a] w-[200px] mx-auto my-7 px-12 py-3 rounded-md text-[#000300] font-bold">
            Start Trail
          </button>
        </div>

        <div
          className="w-full shadow-xl flex flex-col rounded-lg p-4 my-4 
                    hover:scale-105 duration-300 md:my-0"
        >
          <img className="w-20 mx-auto mt-[-3rem]  " src={single} />
          <h2 className="font-bold py-3 text-2xl text-center">Single User</h2>
          <p className="text-4xl font-black text-center py-4">$140</p>
          <div className="text-center font-medium mt-8">
            <p className="border-b mx-8 py-2 border-gray-300">500GB Storage</p>
            <p className="border-b mx-8 py-2 border-gray-300">1 Granted User</p>
            <p className="border-b mx-8 py-2 border-gray-300">Send upto 2TB</p>
          </div>
          <button className="bg-[#00df9a] w-[200px] mx-auto my-7 px-12 py-3 rounded-md text-[#000300] font-bold">
            Start Trail
          </button>
        </div>

        <div
          className="w-full shadow-xl flex flex-col rounded-lg p-4 my-4 
                    hover:scale-105 duration-300"
        >
          <img className="w-20 mx-auto mt-[-3rem]  " src={triple} />
          <h2 className="font-bold py-3 text-2xl text-center">Tripe User</h2>
          <p className="text-4xl font-black text-center py-4">$400</p>
          <div className="text-center font-medium mt-8">
            <p className="border-b mx-8 py-2 border-gray-300"> 2TB Storage</p>
            <p className="border-b mx-8 py-2 border-gray-300">3 Granted User</p>
            <p className="border-b mx-8 py-2 border-gray-300">
              Unlimited Send upto 5TB
            </p>
          </div>
          <button className="bg-[#00df9a] w-[200px] mx-auto my-7 px-12 py-3 rounded-md text-[#000300] font-bold">
            Start Trail
          </button>
        </div>
      </div>
    </div>
  );
}

import Laptop from "../assets/Laptop.jpg";

export default function Analytics() {
  return (
    <div className=" w-full py-16 px-4 bg-white">
      <div className="max-w-[1240px] mx-auto grid md:grid-cols-2">
        <img className="w-[500px] mx-auto my-4 " src={Laptop} alt="/" />
        <div className="flex flex-col justify-center">
          <p className="text-[#00df9a] font-bold">DATA ANALYTICS DASHBOARD</p>
          <h1 className="md:text-4xl sm:text-3xl text-2xl font-bold py-2">
            Manage Data Analytics Centrally
          </h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            Cupiditate, cumque? Commodi maxime recusandae illo dicta, esse sit
            expedita nesciunt minima iure in voluptatem aspernatur provident
            debitis facere odit sequi distinctio. Laudantium exercitationem
            molestiae natus.
          </p>
          <button className="text-[#00df9a] w-[200px] mx-auto my-7 px-12 py-3 rounded-md bg-[#000300]">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

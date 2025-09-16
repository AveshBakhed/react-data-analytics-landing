export default function NewLetter() {
  return (
    <div className="w-full py-16 text-white px-4">
      <div className="max-w-[1240px] mx-auto grid lg:grid-cols-3">
        <div className="md:col-span-2 my-5">
          <h1 className="md:text-4xl sm:text-3xl text-2xl font-bold py-2 ">
            Want Tips & Tricks to optimize your flow ?
          </h1>
          <p>Signup to our newsletter and stay up to date</p>
        </div>
        <div className="my-4">
          <div className="flex flex-col justify-center items-center w-full sm:flex-row sm:justify-evenly sm:gap-3">
            <input
              className="bg-white p-3 w-full rounded-md text-black flex"
              type="text"
              placeholder="input"
            />
            <button className="bg-[#00df9a] w-[200px] mx-auto my-7 px-12 py-3 font-bold rounded-md text-[#000300] sm:px-8">
              Notify me
            </button>
          </div>
          <p>
            We care about protection of your data{" "}
            <span className="text-[#00df9a] border-b">Privacy Policy.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

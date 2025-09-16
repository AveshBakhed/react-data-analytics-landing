import {
  FaInstagram,
  FaTwitterSquare,
  FaGithubSquare,
  FaDribbbleSquare,
  FaFacebookSquare,
} from "react-icons/fa";

export default function Footer() {
  return (
    <div className="max-w-[1240px] w-full py-16 px-4 mx-auto grid md:grid-cols-3 gap-8 text-white">
      <div>
        <h1 className="w-full text-3xl font-bold text-[#00df9a]">REACT.</h1>
        <p className="py-3">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laboriosam
          accusamus, officia molestiae reiciendis, enim sed dolore velit illo
          ipsa, repellat atque ad pariatur vitae id odio.
        </p>
        <div className="flex justify-between md:w-[75%] my-6">
          <FaFacebookSquare size={25} />
          <FaInstagram size={25} />
          <FaTwitterSquare size={25} />
          <FaGithubSquare size={25} />
          <FaDribbbleSquare size={25} />
        </div>
      </div>

      <div className="lg:col-span-2 flex justify-between mt-4">
        <div>
          {" "}
          <h5 className="font-medium text-xl text-gray-400">Solutions</h5>
          <ul>
            <li className="py-1 text-sm">Analytics</li>
            <li className="py-1 text-sm">Marketing</li>
            <li className="py-1 text-sm">E-commerce</li>
            <li className="py-1 text-sm">Insight</li>
          </ul>
        </div>

        <div>
          {" "}
          <h5 className="font-medium text-xl text-gray-400">Support</h5>
          <ul>
            <li className="py-1 text-sm">Pricing</li>
            <li className="py-1 text-sm">Documentation</li>
            <li className="py-1 text-sm">Guides</li>
            <li className="py-1 text-sm">API status</li>
          </ul>
        </div>

        <div>
          {" "}
          <h5 className="font-medium text-xl text-gray-400">Company</h5>
          <ul>
            <li className="py-1 text-sm">About</li>
            <li className="py-1 text-sm">Job</li>
            <li className="py-1 text-sm">Blogs</li>
            <li className="py-1 text-sm">Press</li>
            <li className="py-1 text-sm">Careers</li>
          </ul>
        </div>

        <div>
          {" "}
          <h5 className="font-medium text-xl text-gray-400">Legal</h5>
          <ul>
            <li className="py-1 text-sm">Claim</li>
            <li className="py-1 text-sm">Policy</li>
            <li className="py-1 text-sm">term</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

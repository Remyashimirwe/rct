import { Menu, LogIn} from "lucide-react";
import {Warehouse} from "lucide-react";
function Navbar() {
  return (
    <nav className="flex justify-between bg-gray-900 p-4 text-white">
      <h1 className="font-bold text-2xl  ">Future focus</h1>
      <ul className="flex gap-10 text-2xl mr-3 pr-3 list-none">
        <li className="hover:text-gray-700 hover:border-b-gray-300 hover:border-b-3 transition-all">
          About
        </li>
        <li className="hover:text-gray-700">Home</li>
        <li className="hover:text-gray-700"><LogIn/></li>
        <li className="hover:text-gray-700">logout</li>
        <button className="bg-white text-black w-20 rounded-md cursor-pointer hover:bg-green-100 flex justify-center align-middle mt-1 pt-0.5">
         <Warehouse/>
        </button>
        <div>
          <Menu />
        </div>
      </ul>
    </nav>
  );
}
export default Navbar;

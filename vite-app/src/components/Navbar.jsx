import { Menu, LockKeyhole } from "lucide-react";
export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-4 px-10 bg-gray-700 text-white">
      <h2 className="text-2xl font-bold">Future Focus Academy</h2>

      <ul className="flex gap-4 list-none cursor-pointer text-2xl font-bold">
        <li>Home</li>
        <li>Courses</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <div className="cursor-pointer p-1.5 rounded-md border border-transparent transition-colors duration-200 ease-in-out text-[#e2e8f0] hover:not-last:">
        <Menu />
      </div>
      <div>
        <LockKeyhole />
      </div>
      <button className="bg-white text-black py-4 px-10 rounded-2xl cursor-pointer font-bold border-none hover:bg-gray-200">
        Enroll Now
      </button>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "gray",
    color: "white",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "bold",
  },
  links: {
    display: "flex",
    gap: "25px",
    listStyle: "none",
    cursor: "pointer",
  },
  button: {
    backgroundColor: "white",
    color: "#0d6efd",
    padding: "10px 18px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

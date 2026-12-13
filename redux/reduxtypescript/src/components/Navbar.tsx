import { NavLink } from "react-router-dom";

export interface Navbar {
  id: number;
  links: string;
  name: string;
  active: boolean;
}

const NavBarList: Navbar[] = [
  {
    id: 1,
    links: "/home",
    name: "Home",
    active: true,
  },
  {
    id: 2,
    links: "/create",
    name: "Create",
    active: true,
  },
  {
    id: 3,
    links: "/users",
    name: "Users",
    active: true,
  },
  {
    id: 4,
    links: "/pokemon",
    name: "Pokemon",
    active: true,
  },
];

export default function Navbar() {
  return (
    <div className="font-sans w-full p-1 h-15 text-white bg-slate-700 gap-4 flex justify-between">
      <NavLink to={"/"}>
        <h1 className="p-1 font-bold text-5xl">Toolkit</h1>
      </NavLink>
      <ul className="text-end flex flex-row">
        {NavBarList.map((nav: Navbar) => (
          <NavLink key={nav.id} to={nav.links}>
            <li
              className={`p-1 m-1 hover:underline ${
                nav.active === false ? "hidden" : ""
              }`}
            >
              {nav.name}
            </li>
          </NavLink>
        ))}
      </ul>
    </div>
  );
}
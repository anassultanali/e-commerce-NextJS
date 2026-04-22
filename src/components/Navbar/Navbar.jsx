import Link from "next/link";
import { navItems } from "./data";
import LogoutBtn from "../button/logoutBtn";
import Logo from "../LOGO/Logo";

export default function Navbar() {
  return (
    <nav className="overflow-hidden flex items-center justify-between">
      <div className="flex gap-4 ">
        {navItems.map((item) => (
          <Link
            key={item.id}
            className="hover:text-[#6c63ff] text-[1.2rem] p-2"
            href={item.url}
          >
            {item.title}
          </Link>
        ))}
      </div>
      <Logo />
    </nav>
  );
}

import Image from "next/image";
import Link from "next/link";
import { icons } from "./data";
export default function Footer() {
  return (
    <footer className="flex text-[1rem] justify-between p-3 bg-[#6c63ff] ">
      <p>
        تطوير {" "}
        <Link href={"#"} className="font-bold hover:text-[#9490e6] ">
          Perfect Sofit
        </Link>
      </p>
      <div className="flex gap-2 items-center ">
        {icons.map((item) => (
          <Link
            href={item.link}
            key={item.id}
            className="opacity-70 hover:opacity-100"
          >
            <Image
              key={item.id}
              src={item.URL}
              height={30}
              width={30}
              alt={item.name}
            />
          </Link>
        ))}
      </div>
    </footer>
  );
}

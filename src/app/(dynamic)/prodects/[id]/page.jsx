import Image from "next/image";
import test from "../../../../../public/images/test.png";
import Link from "next/link";

export default function Post() {
  return (
    <div className="w-[90%] mx-auto  ">
      <div>
        <h1 className="text-[2rem]">العنوان</h1>
        <p className="text-[1rem]">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Omnis
          possimus necessitatibus minus maiores exercitationem!{" "}
        </p>
      </div>
      <div>
        <Image className="mx-auto" src={test} alt={1} />
      </div>
      <div className="my-7 w-[80%] mx-auto ">
       <p> Lorem ipsum, dolor sit amet consectetur adipisicing elit. Beatae et
        saepe perferendis consectetur molestias perspiciatis reiciendis
        architecto ipsam magni modi aperiam minus repudiandae nisi accusantium
        velit laborum, odio eum ratione?</p>
      <Link href="#" className="block  text-center text-[1.5rem] p-3 bg-green-400 rounded  ">أطلب الأن</Link>
      </div>
    </div>
  );
}

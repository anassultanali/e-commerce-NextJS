import Image from "next/image";
import Hero from "../../public/images/hero.svg";
import Link from "next/link";
export default function Home() {
  return (
    <div className="pt-10 px-5 place-content-center grid grid-cols-1 cont mb-60 text-center lg:text-start lg:grid-cols-2">
      {/* ---------------- */}
      <div className="py-10 place-content-center ">
        <h1 className="text-4xl font-black">متجر حمود لجميع مستلزمات الهواتف</h1>
        <p>
          {" "}
          يوجد لدينا جميع مستلزمات يوجد لدينا جميع مستلزمات يوجد لدينا جميع
          مستلزمات يوجد لدينا جميع مستلزمات يوجد لدينا جميع مستلزمات يوجد لدينا
          جميع مستلزمات يوجد لدينا جميع مستلزمات{" "}
        </p>

        <Link href={"/prodects"} className="">
          <button className=" bg-[#6c63ff] my-5 p-1  cursor-pointer text-white  text-[1.3rem]  rounded   ">
            تسوق الأن 
          </button>
        </Link>
      </div>
      <div className="mt-10">
        <Image className="w-[100%]" src={Hero} alt="hero" />

        {/*-------color #6c63ff--------  */}
      </div>
    </div>
  );
}

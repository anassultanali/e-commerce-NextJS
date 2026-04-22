import Image from "next/image";
import Link from "next/link";
import React from "react";
import test from "../../../../public/images/test.png";

export default function Prodects() {
  return (
    <div className=" min-h-screen bg-amber-300 grid w-fit mx-auto grid-cols-1 justify-center sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 ">

      <div className="bg-white h-fit w-[20rem] place-content-center  ">
        <Link className="bg-amber-50" href={"prodects/id"}>
          <Image src={test} alt="test" />
          <div>
            <h1>العنوان</h1>
            <p>الوصفالوصفالوصفالوصف الوصف الوصف الوصف الوصف الوصف</p>
          </div>
        </Link>
      </div>
     
      
  
    </div>
  );
}

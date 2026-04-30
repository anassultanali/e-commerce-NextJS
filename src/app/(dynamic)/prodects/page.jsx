import Image from "next/image";
import Link from "next/link";
import React from "react";
import test from "../../../../public/images/test.png";

async function getData() {
  const res = await fetch("https://dummyjson.com/products");
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  return res.json();
}

export default async function Prodects() {
  const prodectsData = await getData();
  console.log("Stay safe")
  return (
    <div className=" min-h-screen my-6 grid w-fit mx-auto grid-cols-1 justify-center sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 ">
      {
        prodectsData.products.map((prodect) => {
          return (
            <div key={prodect.id} className="CARD border-2 border-[#e1e1e2] rounded-t-4xl   overscroll-auto w-[20rem] place-content-center shadow shadow-black  ">
              <Link className="bg-amber-50" href={`prodects/${prodect.id}`}>
                <Image src={prodect.thumbnail} width={400} height={400} alt={prodect.title} />
                <div className="bg-[#6c63ff] h-[8rem]  text-white flex flex-col items-center text-center justify-center gap-2">
                  <p className="bg-green-500 p-1 rounded ">{prodect.price} ريال</p>
                  <h1 className="text-[1.5rem] font-bold  " >{prodect.title}</h1>
                  
                </div>
              </Link>
            </div>
          );
        })
      }



      
    </div>
  );
}

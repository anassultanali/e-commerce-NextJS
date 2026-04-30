import Image from "next/image";
import test from "../../../../../public/images/test.png";
import WhatsappM from "@/helper/WhatsappM";

async function getData(id) {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  return res.json();
}

export default async function Post({ params }) {

 //hill --------------------------------- 
  const resolvedParams = await params

  const prodectData = await getData(resolvedParams.id);
  console.log(resolvedParams.id)



  //--------------------------------------


  return (
    <div className="w-[90%] mx-auto border-2 border-gray-300 rounded-lg p-5 my-5 shadow-xl">
      <div>
        <h1 className="text-[2rem]">{prodectData.title}</h1>
        
      </div>
      <div>
        <Image className="mx-auto" width={400} height={400} src={prodectData.thumbnail} alt={prodectData.id} />
      </div>
      <div className="my-7 w-[80%] mx-auto border-t-2 border-gray-300 pt-5">
        <p className="text-[1.5rem] font-bold text-green-500">${prodectData.price} ريال</p>
        <p className="my-3">
          {prodectData.description}
        </p>

        <WhatsappM prodect={prodectData} />
      </div>
    </div>
  );
}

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
  const prodect = {
    id: 1,
    name: "سماعات بلوتوث",
    price: "3,500 ريال",
    description:
      "سماعات بلوتوث عالية الجودة مع صوت نقي وتصميم مريح. مثالية للاستماع إلى الموسيقى والمكالمات الهاتفية أثناء التنقل.",
  };

  return (
    <div className="w-[90%] mx-auto  ">
      <div>
        <h1 className="text-[2rem]">{prodectData.title}</h1>
        
      </div>
      <div>
        <Image className="mx-auto" width={500} height={500} src={prodectData.thumbnail} alt={prodectData.id} />
      </div>
      <div className="my-7 w-[80%] mx-auto ">
        <p>{prodectData.price}</p>
        <p>
          {prodectData.description}
        </p>

        <WhatsappM prodect={prodectData} />
      </div>
    </div>
  );
}

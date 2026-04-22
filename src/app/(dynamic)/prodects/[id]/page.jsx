"use client";

import Image from "next/image";
import test from "../../../../../public/images/test.png";
import WhatsappM from "@/helper/WhatsappM";


export default function Post() {
  const prodect = {
    id: 1,
    name: "سماعات بلوتوث",
    price: "3,500 ريال",
    description: "سماعات بلوتوث عالية الجودة مع صوت نقي وتصميم مريح. مثالية للاستماع إلى الموسيقى والمكالمات الهاتفية أثناء التنقل.",
  };


  return (
    <div className="w-[90%] mx-auto  ">
      <div>
        <h1 className="text-[2rem]">العنوان</h1>
        <p className="text-[1rem]">
          لوريم إيبسوم هو ببساطة نص شكلي (بمعنى أن الغاية هي الشكل وليس المحتوى) ويُستخدم في صناعات المطابع ودور النشر. كان لوريم إيبسوم ولا يزال المعيار للنص الشكلي منذ القرن الخامس عشر عندما قامت مطبعة مجهولة بوضع نص لوريم إيبسوم في كتاب وتجربته. لم ينجو فقط خمسة قرون، بل قفز أيضًا إلى التنضيد الإلكتروني، دون أن يتغير جوهريًا.
        </p>
      </div>
      <div>
        <Image className="mx-auto" src={test} alt={1} />
      </div>
      <div className="my-7 w-[80%] mx-auto ">
       <p> لوريم إيبسوم هو ببساطة نص شكلي (بمعنى أن الغاية هي الشكل وليس المحتوى) ويُستخدم في صناعات المطابع ودور النشر</p>
      
      <WhatsappM prodect={prodect} />
      </div>
    </div>
  );
}

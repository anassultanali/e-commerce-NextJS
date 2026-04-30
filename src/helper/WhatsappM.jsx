"use client";

import { ArrowBigLeft } from "lucide-react";
import React from "react";

export default function WhatsappM({ prodect }) {
  const phoneNumber = "+967779208780";
  const message = `السلام عليكم أريد شراء المنتج: ${prodect.title}
    بسعر: ${prodect.price}
    الوصف: ${prodect.description}
    رقم المنتج: ${prodect.id}`;
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  return <a className="block  text-center text-[1.5rem] p-3 bg-green-400 rounded  " href={whatsappUrl} target="_blank" rel="noopener noreferrer">
   أطلب الأن عبر واتساب
  </a>;
}
 



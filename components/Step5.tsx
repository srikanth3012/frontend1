import React from "react";
import thankYou from "@/assets/images/icon-thank-you.svg";
import Image from "next/image";

const Step5 = () => {
  return (
    <div className="container text-sm md:text-lg relative top-24 bg-white rounded-lg px-6 py-28 md:py-16 ">
      <div className="flex flex-col items-center gap-y-2 text-gray-500 ">
        <Image
          alt="thankYou"
          src={thankYou}
          width={300}
          height={400}
          className="w-16 h-16 my-2"
        />
        <p className="font-semibold text-black">Thank You</p>
        <p>Thanks for the Confirmation your SubScription!</p>
        <p className="px-10 text-center">
          we hope you have fun usig our platform. if you ever need support,
          please feel free to email us at support@loregam.com
        </p>
      </div>
    </div>
  );
};

export default Step5;

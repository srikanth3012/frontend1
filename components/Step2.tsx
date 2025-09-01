import React, { useState } from "react";
import arcade from "@/assets/images/icon-arcade.svg";
import advanced from "@/assets/images/icon-advanced.svg";
import pro from "@/assets/images/icon-pro.svg";
import Image from "next/image";
import { FormState } from "@/app/page";

type Step2Props = {
  stepHandler: (step: number) => void;
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>; // 👈 added
};

const Step2: React.FC<Step2Props> = ({ stepHandler, form, setForm }) => {
  const [select, setSelect] = useState(0);

  const plans = [
    {
      id: 1,
      icon: arcade,
      name: "Arcade",
      month: "$9/mo",
      year: "$90/yr",
      offer: "2 months free",
    },
    {
      id: 2,
      icon: advanced,
      name: "Advanced",
      month: "$12/mo",
      year: "$120/yr",
      offer: "2 months free",
    },
    {
      id: 3,
      icon: pro,
      name: "Pro",
      month: "$15/mo",
      year: "$150/yr",
      offer: "2 months free",
    },
  ];
  // Form submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents page reload
    stepHandler(3); // Go to step 1 (or next step logic)
    setForm((prev) => ({ ...prev, planType: plans[select - 1] }));
  };

  const handlePlan = () => {
    setForm((prev) => ({
      ...prev,
      plan: form?.plan === "month" ? "year" : "month",
    }));
    console.log("w");
  };
  return (
    <div className="container relative top-24 md:static  h-full bg-white rounded-2xl p-6">
      <div className="flex flex-col md:py-5 gap-y-4 md:gap-y-10 ">
        {/* Heading */}
        <div className="space-y-2">
          <h1 className=" text-2xl md:text-4xl font-bold">Select Your Plan</h1>
          <p className=" text-sm md:text-[16px] text-gray-400">
            You have the option of month or year billing
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 md:flex flex-col  md:gap-x-2 "
        >
          <div className="md:flex space-y-6 md:space-y-0">
            {plans.map((item) => (
              <div key={item?.id} className="container">
                <div
                  className={`flex md:flex-col items-start md:justify-between md:w-36 md:min-h-44 md:max-h-48 gap-x-4  border-2 ${
                    select === item?.id ? "border-blue-900" : "border-gray-300"
                  } rounded-lg cursor-pointer p-4`}
                  onClick={() => setSelect(item?.id)}
                >
                  <Image
                    src={item?.icon}
                    alt={item?.name}
                    width={300}
                    height={300}
                    className="w-10 h-10"
                  />
                  <div>
                    <h1 className="text-md font-bold">{item?.name}</h1>
                    <p className="text-sm text-gray-500 ">{item[form?.plan]}</p>
                    {form?.plan === "year" && (
                      <div className="text-[12px]">{item?.offer}</div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Button */}
          <div className="flex items-center justify-center gap-4 bg-sky-100 px-6 py-2 md:fixed md:w-[500px] md:bottom-56 ">
            <p>Monthly</p>
            <div
              onClick={handlePlan}
              className={` w-12 h-6 bg-blue-950  rounded-full  text-sm flex items-center  `}
            >
              <p
                className={`w-4 h-4 bg-white rounded-full m-1 transform transition-transform duration-300 ease-in-out
                  ${form?.plan === "year" ? "translate-x-6" : "translate-x-0"}`}
              ></p>
            </div>
            <p>Yearly</p>
          </div>

          <div className="fixed bottom-0 left-0 right-0 p-4  md:p-0 w-full bg-white md:relative md:top-49 flex justify-between ">
            <button
              type="button"
              className="bg-none text-gray-500 px-6 py-3 rounded-xl "
              onClick={() => stepHandler(1)}
            >
              Go Back
            </button>
            <button
              type="submit"
              className="bg-blue-900 text-white px-6 py-3 rounded-xl "
            >
              Next Step
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Step2;

import React, { useRef } from "react";
import { AddOn, FormState } from "@/app/page";

type Step3Props = {
  stepHandler: (step: number) => void;
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>; // 👈 added
};

const Step3: React.FC<Step3Props> = ({ stepHandler, form, setForm }) => {
  let selectService: AddOn[] = [];

  const uniqService = useRef<Record<number, boolean>>({});

  const plans = [
    {
      id: 1,
      name: "Online Service ",
      desc: "Access to Multiplayer Games",
      month: "+$1/mo",
      year: "+$10/yr",
    },
    {
      id: 2,

      name: "larger Service",
      desc: "Access to Multiplayer Games",
      month: "+$2/mo",
      year: "+$20/yr",
    },
    {
      id: 3,

      name: "Customizable Profile",
      desc: "Access to Multiplayer Games",
      month: "+$2/mo",
      year: "+$20/yr",
    },
  ];
  // Form submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents page reload
    stepHandler(4); // Go to step 1 (or next step logic)
    setForm((prev) => ({ ...prev, addOns: [...selectService] }));
  };

  // const handleservice = (i: number) => {
  //   if (uniqService[i]) {
  //     selectService = selectService.filter((item) => item?.id != i + 1);
  //     uniqService[i] = false;
  //   } else {
  //     selectService.push(plans[i]);
  //     uniqService[i] = true;
  //   }
  // };

  const handleService = (i: number) => {
    const isSelected = uniqService.current[i] || false;

    if (isSelected) {
      selectService = selectService.filter((item) => item?.id != i + 1);
      uniqService.current[i] = false;
    } else {
      selectService.push(plans[i]);
      uniqService.current[i] = true;
    }
  };

  return (
    <div className="container relative top-24 md:static  h-full  bg-white rounded-2xl p-6 md:p-16">
      <div className="flex flex-col gap-y-4 md:gap-y-10 ">
        {/* Heading */}
        <div className="space-y-2">
          <h1 className=" text-2xl md:text-4xl font-bold text-black">
            Pick Add-ons
          </h1>
          <p className=" text-sm md:text-[16px] text-gray-400">
            Add-ons enhance your gaming experience
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6  md:gap-x-4 ">
          {plans.map((item, i) => (
            <div key={item?.id} className="container">
              <div className="flex  justify-evenly  items-center  md:justify-between  gap-x-4  border-2 border-gray-300 rounded-lg p-4">
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    className="w-5 h-5"
                    onClick={() => handleService(i)}
                  />
                  <div>
                    {" "}
                    <h1 className="text-md font-bold">{item?.name}</h1>
                    <p className="text-sm text-gray-300">{item?.desc}</p>
                  </div>
                </div>
                <p className="text-sm text-blue-700 ">{item[form?.plan]}</p>
              </div>
            </div>
          ))}

          {/* Button */}

          <div className=" fixed bottom-0 left-0 right-0 p-4 md:p-0 w-full bg-white md:relative md:top-20 flex justify-between  ">
            <button
              type="button"
              className="bg-none text-gray-500 px-6 py-3 rounded-xl "
              onClick={() => stepHandler(2)}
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

export default Step3;

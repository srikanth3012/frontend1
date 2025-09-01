"use client";

import { useEffect, useState } from "react";
import { FormState } from "@/app/page";

type Step4Props = {
  stepHandler: (step: number) => void;
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>; // 👈 added
};

const Step4: React.FC<Step4Props> = ({ stepHandler, form, setForm }) => {
  const [num, setNum] = useState(0);

  useEffect(() => {
    let total = 0;

    // ✅ PlanType (mandatory now, not null)
    if (form.planType) {
      const planPrice =
        form.plan === "month" ? form.planType.month : form.planType.year;
      total += parseInt(planPrice.match(/\d+/)?.[0] || "0", 10);
    }

    // ✅ AddOns
    form.addOns.forEach((item) => {
      const addOnPrice = form.plan === "month" ? item.month : item.year;
      total += parseInt(addOnPrice.match(/\d+/)?.[0] || "0", 10);
    });

    setNum(total);
  }, [form]);

  return (
    <div className="w-full h-full flex flex-col md:py-14 md:px-20 px-6 py-8 rounded-lg relative top-24 md:top-0 bg-white">
      {/* Header */}
      <div className="w-full mb-8 space-y-2 ">
        <h1 className="text-2xl font-bold text-blue-950">Finishing up</h1>
        <p className="text-gray-400 text-md">
          Double-check everything looks OK before confirming.
        </p>
      </div>

      {/* Plan Summary */}
      <div className="w-full flex flex-col bg-sky-50 rounded-lg p-4 m-0 md:m-2">
        <div className="flex justify-between items-center border-b-[1px] border-gray-400 pb-3 ">
          <div>
            <p className="text-sm font-semibold text-blue-900">
              {form.planType?.name} ({form.plan})
            </p>
            <button
              onClick={() => stepHandler(2)}
              className="text-gray-400 underline text-xs"
            >
              Change
            </button>
          </div>
          <p className="font-semibold text-black">
            {form.plan === "month" ? form.planType?.month : form.planType?.year}
          </p>
        </div>

        {/* AddOns */}
        <div className="w-full  space-y-3 text-[12px] mt-3">
          {form.addOns.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center  text-gray-500"
            >
              <p>{item.name}</p>
              <p className="text-black">
                {form.plan === "month" ? item.month : item.year}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Total */}
      <div className="w-full flex justify-between items-center mt-4 px-2 md:mx-2">
        <p className="text-gray-500 text-sm">
          Total (per {form.plan === "month" ? "month" : "year"})
        </p>
        <p className="font-bold text-lg text-blue-900">
          +${num}/{form.plan === "month" ? "mo" : "yr"}
        </p>
      </div>

      {/* Actions */}
      <div className="w-full flex justify-between fixed md:absolute bottom-0 left-0 p-4 md:px-20 bg-white md:bg-none ">
        <button onClick={() => stepHandler(2)} className="px-6">
          Back
        </button>
        <button
          onClick={() => stepHandler(5)}
          className="px-6 py-2 rounded-lg bg-blue-900 text-white"
        >
          Confirm
        </button>
      </div>
    </div>
  );
};
export default Step4;

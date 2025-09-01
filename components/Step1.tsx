"use client";
import React from "react";

type AddOn = {
  id: number;
  name: string;
  desc: string;
  month: string;
  year: string;
};
type PlanType = {
  id: number;
  icon: string;
  name: string;
  month: string;
  year: string;
  offer: string;
} | null;

type FormState = {
  name: string;
  gmail: string;
  number: string;
  plan: "month" | "year";
  planType: PlanType;
  addOns: AddOn[];
  status: boolean;
};

type Step1Props = {
  stepHandler: (step: number) => void;
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>; // 👈 added
};

const Step1: React.FC<Step1Props> = ({ stepHandler, form, setForm }) => {
  // Form submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents page reload

    if (form.number.length === 10) {
      stepHandler(2); // Go to step 1 (or next step logic)
    } else {
      setForm({ ...form, status: true });
    }
  };

  const handleForm = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="container relative top-24 md:static  h-full bg-white rounded-2xl p-6">
      <div className="flex flex-col md:py-[10%] gap-y-4 md:gap-y-10 ">
        {/* Heading */}
        <div className="space-y-2">
          <h1 className=" text-2xl md:text-4xl font-bold">Personal info</h1>
          <p className=" text-sm md:text-[16px] text-neutral-700">
            Please provide your name, email address, and phone number
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div className="flex flex-col gap-y-2">
            <label className="font-bold text-sm">Name</label>
            <input
              type="text"
              name="name"
              onChange={handleForm}
              className="border-2 border-gray-200 focus:border-blue-800 w-full p-2 rounded-xl"
              placeholder="ex: Srikanth"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-y-2">
            <label className="font-bold text-sm">Email Address</label>
            <input
              type="gmail"
              name="gmail"
              onChange={handleForm}
              placeholder="ex: Srikanth@gmail.com"
              className="border-2 border-gray-200 focus:border-blue-400 w-full p-2 rounded-xl"
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-y-2">
            <div className="flex justify-between">
              <label className="font-bold text-sm ">Phone Number </label>
              <p className="text-red-500 space-x-20">
                {form?.status && !form.number.length && "field is Required"}
              </p>
            </div>
            <input
              type="text"
              name="number"
              onChange={handleForm}
              placeholder="ex: 9848099782"
              className={`border-2 ${
                form.status ? "border-red-600" : "border-gray-200"
              } focus:border-blue-400 w-full p-2 rounded-xl`}
            />
          </div>
          {form.status && form.number.length ? "Enter Correct Number" : ""}

          {/* Button */}
          <div
            className="bg-white w-full fixed bottom-0 right-0 p-4 flex justify-end 
                md:w-auto md:absolute md:bottom-20 md:right-[20%] md:p-0 md:bg-transparent "
          >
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

export default Step1;

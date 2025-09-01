"use client";
import Image from "next/image";
import Step1 from "@/components/Step1";
import Step2 from "@/components/Step2";
import Step3 from "@/components/Step3";
import Step4 from "@/components/Step4";
import Step5 from "@/components/Step5";
import desktop from "@/assets/images/bg-sidebar-desktop.svg";
import mobile from "@/assets/images/bg-sidebar-mobile.svg";
import { useCallback, useState } from "react";

export type AddOn = {
  id: number;
  name: string;
  desc: string;
  month: string;
  year: string;
};
export type PlanType = {
  id: number;
  icon: string;
  name: string;
  month: string;
  year: string;
  offer: string;
} | null;

export type FormState = {
  name: string;
  gmail: string;
  number: string;
  plan: "month" | "year";
  planType: PlanType;
  addOns: AddOn[];
  status: boolean;
};

export default function Home() {
  const [activeStep, setActiveStep] = useState(1);
  const [form, setForm] = useState<FormState>({
    name: "",
    gmail: "",
    number: "",
    plan: "month",
    planType: {
      id: 0,
      icon: "",
      name: "",
      month: "",
      year: "",
      offer: "",
    },
    addOns: [],
    status: false,
  });

  const stepHandler = useCallback((step: number) => {
    setActiveStep(step);
  }, []);

  return (
    <div className=" bg-teal-100 flex md:justify-center md:items-center h-screen w-full">
      <div className="container">
        <div className="md:flex  md:bg-white p-4 rounded-xl md:min-w-[40rem] md:max-w-[60rem]  m-auto">
          {" "}
          <div className="relative flex-1">
            <Image
              alt="desktop"
              src={desktop}
              width={300}
              height={300}
              priority // ✅ ensures it is preloaded (not lazy)
              fetchPriority="high" // ✅ tells browser it's important
              className=" relative hidden md:block "
            />
            <Image
              alt="mobile"
              src={mobile}
              width={300}
              height={300}
              priority // ✅ ensures it is preloaded (not lazy)
              fetchPriority="high" // ✅ tells browser it's important
              className=" fixed top-0 left-0 w-full  flex md:hidden  "
            />

            <div className="absolute top-4 md:top-14  text-white">
              <div className=" flex md:flex-col gap-x-4 md:gap-y-6 items-start pl-[3rem] md:pl-10">
                <div className="flex items-center justify-center gap-4">
                  <div
                    className={`w-12 h-12 flex items-center justify-center m-auto ${
                      activeStep === 1
                        ? "bg-sky-200 text-black transition-colors duration-400 ease-linear"
                        : "border-2 border-white"
                    } rounded-full`}
                  >
                    <h1 className=" font-bold  ">1</h1>
                  </div>
                  <div className="hidden md:block">
                    <p className="font-thin text-gray-200 text-md">STEP 1</p>
                    <p className="font-semibold"> YOUR INFO</p>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-4">
                  <div
                    className={`w-12 h-12 flex items-center justify-center m-auto ${
                      activeStep === 2
                        ? "bg-sky-200 text-black transition-colors duration-400 ease-linear"
                        : "border-2 border-white  "
                    } rounded-full`}
                  >
                    <h1 className=" font-bold  ">2</h1>
                  </div>
                  <div className="hidden md:block">
                    <p className="font-thin text-gray-200">STEP 2</p>
                    <p className="font-semibold"> SELECT PLAN</p>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-4">
                  <div
                    className={`w-12 h-12 flex items-center justify-center m-auto ${
                      activeStep === 3
                        ? "bg-sky-200 text-black transition-colors duration-400 ease-linear"
                        : "border-2 border-white "
                    } rounded-full`}
                  >
                    <h1 className=" font-bold  ">3</h1>
                  </div>
                  <div className="hidden md:block">
                    <p className="font-thin text-gray-200">STEP 3</p>
                    <p className="font-semibold"> ADD- ONS</p>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-4">
                  <div
                    className={`w-12 h-12 flex items-center justify-center m-auto ${
                      activeStep === 4
                        ? "bg-sky-200 text-black transition-colors duration-400 ease-linear"
                        : "border-2 border-white "
                    } rounded-full`}
                  >
                    <h1 className=" font-bold ">4</h1>
                  </div>
                  <div className="hidden md:block">
                    <p className="font-thin text-gray-200">STEP 4</p>
                    <p className="font-semibold"> SUMMARY</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-2 text-black">
            {" "}
            {activeStep === 1 && (
              <Step1 stepHandler={stepHandler} form={form} setForm={setForm} />
            )}
            {activeStep === 2 && (
              <Step2 stepHandler={stepHandler} form={form} setForm={setForm} />
            )}
            {activeStep === 3 && (
              <Step3 stepHandler={stepHandler} form={form} setForm={setForm} />
            )}
            {activeStep === 4 && (
              <Step4 stepHandler={stepHandler} form={form} setForm={setForm} />
            )}
            {activeStep === 5 && <Step5 />}
          </div>
        </div>
      </div>
    </div>
  );
}

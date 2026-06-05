import React from "react";
import bg2 from "../Images/bg2.webp";
import bg3 from "../Images/bg3.webp";
import ICV from '../Images/ICV.png';
function ThirdPart() {
  return (
    <>
      <div className=" w-full  text-white">
        <div className="w-full h-[250px] flex bg-blue-950">
          <div className="flex w-1/2 items-center justify-center ">
            <div className=" w-1/2 text-center">
              <h2 className="text-xl leading-normal ">
                We are FTA Certified <br /> Tax Agent & Tax <br /> Agency in UAE
              </h2>
              <button className="mt-5 bg-white hover:bg-gray-100 text-blue-950 font-bold py-2 px-4 rounded">
                Book Now
              </button>
            </div>
          </div>

          <div className="w-1/2 ">
            <img
              src={bg2}
              alt="Two men working together"
              className="w-full h-[250px]"
            />
          </div>
        </div>

        <div className="w-full flex bg-green-500">
          <div className="w-1/2">
            <img
              src={bg3}
              alt="Two men working together"
              className="w-full h-[250px]"
            />
          </div>
          <div className="pl-24 mt-5 grid grid-cols-2 md:grid-cols-2 gap-6 justify-items-center items-center">
            <div className="flex flex-col items-center justify-center p-4 h-full">
              <h2 className="text-xl font-bold">2+</h2>
              <p className="text-sm">BUSINESS PLATFORM</p>
            </div>

            <div className="flex flex-col items-center justify-center p-4 h-full">
              <h2 className="text-xl font-bold">500+</h2>
              <p className="text-sm">HAPPY CLIENT WITH US</p>
            </div>

            <div className="flex flex-col items-center justify-center p-4 h-full">
              <h2 className="text-xl font-bold">450</h2>
              <p className="text-sm">TOTAL PROJECTS DONE</p>
            </div>

            <div className="flex flex-col items-center justify-center p-4 h-full">
              <h2 className="text-xl font-bold">450+</h2>
              <p className="text-sm">PROVIDED SERVICES</p>
            </div>
          </div>
        </div>

        <div>

        <div className="">
            <div className="bg-blue-950 flex p-5 h-[250px] ">
              <div className="w-1/2 flex flex-col items-center justify-items-center">
              <h2 className="text-xl ml-16  leading-normal mt-7   mb-4">
                Get Your ICV  <br/> Certificate in UAE with <br/>Inspire MS Tax Consultancy.
              </h2>
              <button className="bg-green-500 text-wthite -ml-16 hover:bg-gray-100  font-bold py-2 px-4 rounded">
                Book Now
              </button>
            </div>
            <div className="flex ml-16 flex-col justify-items-center items-center w-1/2 justify-center">
            <img
              src={ICV}
              alt="In-Country Value Logo"
              className="rounded-md h-[130px] bg-white"
            />
           
          </div>
            </div>
          
          </div>
        </div>
      </div>
    </>
  );
}

export default ThirdPart;

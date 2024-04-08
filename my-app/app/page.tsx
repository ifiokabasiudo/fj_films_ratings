"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [currentValue, setCurrentValue] = useState(0);
  const [hoverValue, setHoverValue] = useState(undefined);
  const [showModal, setShowModal] = useState(false);

  const router = useRouter();

  const colors = {
    orange: "#FFBA5A",
    grey: "#DDDDDD",
  };

  const stars = Array(5).fill(0);

  const handleClick = (value: number | any) => {
    setCurrentValue(value);
    if (value < 5) {
      setShowModal(true);
    } else {
      router.push("https://instagram.com");
    }
  };

  const handleMouseOver = (value: number | any) => {
    setHoverValue(value);
  };

  const handleMouseLeave = () => {
    setHoverValue(undefined);
  };

  return (
    <>
      <div className="bg-black w-full py-4 text-2xl text-center">Logo</div>
      <main className="flex min-h-screen flex-col items-center p-24 bg-white bg-[url('../public/image3.jpg')] bg-cover bg-center bg-no-repeat">
        {/* <div className="flex items-center justify-center   z-[2] w-1/2"> */}
        <div className="flex flex-col items-center gap-6 text-white bg-slate-900/50 z-10 p-7 rounded-2xl backdrop-blur-sm">
          <h1 className="text-4xl text-center">How would you rate us?</h1>
          <h3 className="text-lg text-center">Choose a star rating below</h3>
          <hr className="w-full h-[2px]" />
          <div className="flex justify-center items-center">
            {stars.map((_, index) => (
              <FaStar
                key={index}
                size={24}
                style={{
                  marginRight: 10,
                  cursor: "pointer",
                }}
                color={
                  (hoverValue || currentValue) > index
                    ? colors.orange
                    : colors.grey
                }
                onClick={() => handleClick(index + 1)}
                onMouseOver={() => handleMouseOver(index + 1)}
                onMouseLeave={handleMouseLeave}
              />
            ))}
          </div>
        </div>

        {/* Modal */}
        {showModal ? (
          <>
            <div className="justify-center text-black items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
              <div className="relative w-auto my-6 mx-auto max-w-3xl">
                {/*content*/}
                <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none px-5">
                  {/*header*/}
                  <div className="flex items-start justify-between py-5 border-b border-solid border-blueGray-200 rounded-t">
                    <h3 className="text-xl font-semibold">
                      Please let us know what we can do to improve
                    </h3>
                    <button
                      className="p-1 ml-auto bg-transparent border-0 text-black opacity-5 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
                      onClick={() => setShowModal(false)}
                    >
                      <span className="bg-transparent text-black opacity-5 h-6 w-6 text-2xl block outline-none focus:outline-none">
                        x
                      </span>
                    </button>
                  </div>
                  {/*body*/}
                  {/* <div className="relative p-6 flex-auto"> */}
                  {/* <textarea className="my-4 text-slate-500 text-md leading-relaxed border-slate-400 rounded-lg w-full" placeholder="Enter text here" /> */}
                  <div className="relative w-full min-w-[200px]">
                  <textarea
                    className="peer h-full min-h-[100px] w-full resize-none rounded-[7px] border border-blue-gray-200 border-t-transparent bg-transparent px-3 py-2.5 font-sans text-sm font-normal text-blue-gray-700 outline outline-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 focus:border-2 focus:border-gray-900 focus:border-t-transparent focus:outline-0 disabled:resize-none disabled:border-0 disabled:bg-blue-gray-50"
                    placeholder=" "
                  ></textarea>
                  <label className="before:content[' '] after:content[' '] pointer-events-none absolute left-0 -top-1.5 flex h-full w-full select-none text-[11px] font-normal leading-tight text-blue-gray-400 transition-all before:pointer-events-none before:mt-[6.5px] before:mr-1 before:box-border before:block before:h-1.5 before:w-2.5 before:rounded-tl-md before:border-t before:border-l before:border-blue-gray-200 before:transition-all after:pointer-events-none after:mt-[6.5px] after:ml-1 after:box-border after:block after:h-1.5 after:w-2.5 after:flex-grow after:rounded-tr-md after:border-t after:border-r after:border-blue-gray-200 after:transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[3.75] peer-placeholder-shown:text-blue-gray-500 peer-placeholder-shown:before:border-transparent peer-placeholder-shown:after:border-transparent peer-focus:text-[11px] peer-focus:leading-tight peer-focus:text-gray-900 peer-focus:before:border-t-2 peer-focus:before:border-l-2 peer-focus:before:border-gray-900 peer-focus:after:border-t-2 peer-focus:after:border-r-2 peer-focus:after:border-gray-900 peer-disabled:text-transparent peer-disabled:before:border-transparent peer-disabled:after:border-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-500">
                    Message
                  </label>
                    </div>
                  {/* </div> */}
                  {/*footer*/}
                  <div className="flex items-center justify-end py-6 px-1 border-t border-solid border-slate-200 rounded-b">
                    <button
                      className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                      type="button"
                      onClick={() => setShowModal(false)}
                    >
                      Close
                    </button>
                    <button
                      className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                      type="button"
                      onClick={() => setShowModal(false)}
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
          </>
        ) : (
          <></>
        )}
        {/* </div> */}
      </main>
    </>
  );
}

"use client";

import { FaStar } from "react-icons/fa";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { useSafeAction } from "./hooks/useSafeAction";
import { ToastContainer } from "react-toastify";
import { BiChevronDown } from "react-icons/bi";

const services = [
  { item: "Photography" },
  { item: "Videography" },
  { item: "Digital Marketing" },
  { item: "Podcast Engineering" },
  { item: "Broadcast Integration" },
];

export default function Home() {
  const [currentValue, setCurrentValue] = useState(0);
  const [hoverValue, setHoverValue] = useState(undefined);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [service, setService] = useState(services[0].item);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [dp, setDp] = useState<File | null>(null);
  // const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const router = useRouter();

  const { run, isLoading } = useSafeAction();

  const colors = {
    orange: "#FFBA5A",
    grey: "#DDDDDD",
  };

  const stars = Array(5).fill(0);

  const handleSubmit = async () => {
    await run(
      async () => {
        if (!name || currentValue === 0 || !service) {
          throw new Error("Name, rating, and service are required");
        }

        // setLoading(true);

        let avatarUrl: string | null = null;

        // 1. Upload avatar (if provided)
        if (dp) {
          const fileExt = dp.name.split(".").pop();
          const fileName = `${crypto.randomUUID()}.${fileExt}`;

          const { error: uploadError } = await supabase.storage
            .from("avatars")
            .upload(fileName, dp);

          if (uploadError) {
            console.error(uploadError);
            // setLoading(false);
            return;
          }

          const { data } = supabase.storage
            .from("avatars")
            .getPublicUrl(fileName);

          avatarUrl = data.publicUrl;
        }

        // 2. Insert review
        const { error } = await supabase.from("reviews").insert({
          name,
          message,
          rating: currentValue,
          avatar_url: avatarUrl,
          service,
        });

        if (error) {
          console.error(error);
        } else {
          setShowModal(false);
          setName("");
          setMessage("");
          setDp(null);
          setCurrentValue(0);
          setService(services[0].item);
        }

        // setLoading(false);
      },
      { loading: "Saving review...", success: "Review saved" }
    );
  };

  const handleClick = (value: number | any) => {
    setCurrentValue(value);
    if (value <= 5) {
      setShowModal(true);
    } else {
      router.push("#");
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
      <ToastContainer />
      <div className="bg-black w-full py-4 text-2xl text-center">FJ Films</div>
      <main className="flex min-h-screen flex-col items-center py-24 px-4 bg-white bg-[url('../public/image3.png')] bg-cover bg-center bg-no-repeat">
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
            <div className="justify-center px-4 text-black items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
              <div className="relative w-auto my-6 mx-auto max-w-3xl">
                {/*content*/}
                <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none py-5 px-7">
                  {/*header*/}
                  <div className="flex py-5">
                    <h3 className="text-xl font-semibold">
                      Tell us a little about why you chose this rating
                    </h3>
                  </div>
                  {/*body*/}
                  {/* <div className="relative p-6 flex-auto"> */}
                  {/* <textarea className="my-4 text-slate-500 text-md leading-relaxed border-slate-400 rounded-lg w-full" placeholder="Enter text here" /> */}
                  <div className="mb-5">
                    <label>Profile Picture (optional)</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setDp(e.target.files?.[0] || null)}
                      className="w-full"
                    />
                  </div>
                  <div className="mb-5">
                    <label>Full Name</label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="h-full w-full rounded-[7px] border border-gray-400 px-3 py-2.5"
                    />
                  </div>
                  <div className="mb-5 relative">
                    <label className="block mb-1">Service</label>

                    <button
                      type="button"
                      onClick={() => setServiceOpen((prev) => !prev)}
                      className="flex justify-between items-center w-full text-left rounded-[7px] border border-gray-400 px-3 py-2.5 bg-white"
                    >
                      {service}
                      <BiChevronDown size={20}/>
                    </button>

                    {serviceOpen && (
                      <ul className="absolute z-50 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg">
                        {services.map((s) => (
                          <li
                            key={s.item}
                            onClick={() => {
                              setService(s.item);
                              setServiceOpen(false);
                            }}
                            className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                          >
                            {s.item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="relative w-full min-w-[200px]">
                    <label>Message</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="h-full min-h-[100px] w-full rounded-[7px] border border-gray-400 px-3 py-2.5"
                    />
                  </div>
                  {/* </div> */}
                  {/*footer*/}
                  <div className="flex items-center justify-end pt-6 gap-2">
                    <button
                      disabled={isLoading}
                      className={`text-white bg-rose-600 font-bold rounded-md uppercase px-6 py-3 text-sm outline-none focus:outline-none ease-linear transition-all duration-150 ${
                        isLoading && "bg-opacity-50 cursor-not-allowed"
                      }`}
                      type="button"
                      onClick={() => setShowModal(false)}
                    >
                      Close
                    </button>
                    <button
                      className={`bg-emerald-500 text-white font-bold uppercase text-sm px-6 py-3 rounded ${
                        isLoading && "bg-opacity-50 cursor-not-allowed"
                      }`}
                      type="button"
                      disabled={isLoading}
                      onClick={handleSubmit}
                    >
                      {isLoading ? "Submitting..." : "Submit"}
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

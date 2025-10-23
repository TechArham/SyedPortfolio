import React, { useState } from "react";
import Link from "next/link";
import { LuPhoneCall } from "react-icons/lu";
import { MdOutlineEmail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { Button } from "@material-tailwind/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

const init = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

const Contact = () => {
  const [contact, setContact] = useState(init);
  const [isLoading, setIsloading] = useState(false);

  const notify = () => toast.success("Thanks for contact with Me!");
  const eror = () => toast.error("Internal Server Error!");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsloading(true);
      const response = await axios.post(
        "https://syed-delwar-dashboard.vercel.app/api/client",
        contact
      );

      if (response.data.ok) {
        notify();

        setContact(init);
        setIsloading(false);
      }
    } catch (error) {
      console.error("Error:", error);
      eror();
      setIsloading(false);
    }
  };

  return (
    <section id="contact" className="bg-[#050709] w-full py-20">
      <ToastContainer position="bottom-right" />

      <div className="container mx-auto">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div className="flex flex-col gap-10 md:order-last lg:ml-[110px]">
            <div className="flex gap-5 items-center">
              <div className="contact_icon_box flex items-center justify-center">
                <LuPhoneCall className="text-white" />
              </div>
              <div className="space-y-2">
                <p className="text-[#dddddd] text-[16px] leading-[24px]">
                  Phone
                </p>
                <Link
                  href={"#"}
                  className="text-[20px] leading-[30px] text-white  hover:text-[#8750f7] transition-all duration-300"
                >
                  (929)642-9246
                </Link>
              </div>
            </div>
            <div className="flex gap-5 items-center">
              <div className="contact_icon_box flex items-center justify-center">
                <MdOutlineEmail className="text-white" />
              </div>
              <div className="space-y-2">
                <p className="text-[#dddddd] text-[16px] leading-[24px]">
                  Email
                </p>
                <Link
                  href={"#"}
                  className="text-[20px] leading-[30px] text-white  hover:text-[#8750f7] transition-all duration-300"
                >
                  syeddelwarh.sdh@gmail.com
                </Link>
              </div>
            </div>
            <div className="flex gap-5 items-start">
              <div className="contact_icon_box flex items-center justify-center">
                <IoLocationOutline className="text-white" />
              </div>
              <div className="space-y-2">
                <p className="text-[#dddddd] text-[16px] leading-[24px]">
                  Address
                </p>
                <Link
                  href={"#"}
                  className="text-[20px] leading-[30px] text-white  hover:text-[#8750f7] transition-all duration-300"
                >
                  Albany, <br />
                  New york, USA
                </Link>
              </div>
            </div>
          </div>
          {/* input start  */}
          <div className=" bg-[#140C1C] w-full rounded-[15px] lg:p-[40px] px-2 py-5">
            <div className="flex flex-col gap-4">
              <h1 className="text_gradient font-bold text-[30px] leading-[36px] lg:text-[45px] lg:leading-[54px]">
                Let’s work together!
              </h1>
              <p className="text-[16px] leading-[24px] text-[#dddddd] font-normal">
                As a project coordinator, I excel in designing and managing
                beautifully simple projects. I'm passionate about creating
                elegant solutions through both design and coding.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="form_group">
                    <input
                      type="name"
                      name="name"
                      placeholder="First name"
                      onChange={(e) =>
                        setContact({ ...contact, firstName: e.target.value })
                      }
                      disabled={isLoading}
                      required
                      value={contact?.firstName}
                      className="placeholder:text-[#757575]"
                    />
                  </div>
                  <div className="form_group">
                    <input
                      type="name"
                      name="name"
                      placeholder="Last name"
                      onChange={(e) =>
                        setContact({ ...contact, lastName: e.target.value })
                      }
                      disabled={isLoading}
                      required
                      value={contact?.lastName}
                      className="placeholder:text-[#757575]"
                    />
                  </div>
                  <div className="form_group">
                    <input
                      type="email"
                      name="email"
                      onChange={(e) =>
                        setContact({ ...contact, email: e.target.value })
                      }
                      disabled={isLoading}
                      required
                      value={contact?.email}
                      placeholder="Email address"
                      className="placeholder:text-[#757575]"
                    />
                  </div>
                  <div className="form_group">
                    <input
                      type="number"
                      name="number"
                      placeholder="Phone number"
                      onChange={(e) =>
                        setContact({ ...contact, phone: e.target.value })
                      }
                      disabled={isLoading}
                      required
                      value={contact?.phone}
                      className="placeholder:text-[#757575]"
                    />
                  </div>
                  <div className="form_group col-span-2">
                    <textarea
                      rows={12}
                      type="number"
                      name="number"
                      placeholder="Message"
                      onChange={(e) =>
                        setContact({ ...contact, message: e.target.value })
                      }
                      disabled={isLoading}
                      required
                      value={contact?.message}
                      className="placeholder:text-[#757575]"
                    />
                  </div>
                  <div className="mt-2">
                    <Button
                      type="submit"
                      variant="gradient"
                      size="sm"
                      className="text-[15px] leading-[22px] font-bold text-white normal-case py-2 px-7 rounded-full btn-primary  lg:mr-0  "
                    >
                      Send Message
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

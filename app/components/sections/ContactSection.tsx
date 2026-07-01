"use client";

import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <section className="bg-[#212429] py-24">
      <div className="layout-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-14 items-stretch">

          {/* ===================================== */}
          {/* FORM CARD */}
          {/* ===================================== */}
          <div
            className="
              rounded-[32px]
              border border-white/10
              bg-[#262A2F]
              p-8 md:p-12
              shadow-[0_25px_70px_rgba(0,0,0,.35)]
            "
          >
            <h2 className="text-3xl md:text-4xl font-bold leading-[1.35]">
              <span className="text-white">Ask us </span>
              <span className="text-[#9FE870]">anything</span>
              <span className="text-white">
                {" "}or just say hi, we will get back to you promptly
              </span>
            </h2>

            <form onSubmit={handleSubmit} className="mt-14 space-y-10">

              {/* ================= ROW 1 ================= */}
              <div className="grid md:grid-cols-2 gap-10">
                <Field label="Name">
                  <input
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="contact-input"
                  />
                </Field>

                <Field label="Email">
                  <input
                    name="email"
                    placeholder="example@yourdomain.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="contact-input"
                  />
                </Field>
              </div>

              {/* ================= ROW 2 ================= */}
              <div className="grid md:grid-cols-2 gap-10">
                <Field label="Phone Number">
                  <input
                    name="phone"
                    placeholder="Your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="contact-input"
                  />
                </Field>

                <Field label="Type of Project">
                  <div className="relative group">
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="contact-select"
                    >
                      <option value="">Select type of project</option>
                      <option>360 Virtual Tour</option>
                      <option>Creative Video</option>
                      <option>Corporate Profile</option>
                      <option>Other</option>
                    </select>

                    <svg
                      className="
                        absolute
                        right-2
                        top-1/2
                        h-3
                        w-3
                        -translate-y-1/2
                        text-white/60
                        transition-transform
                        duration-300
                        group-focus-within:rotate-180
                      "
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                </Field>
              </div>

              {/* ================= MESSAGE ================= */}
              <Field label="Message">
                <textarea
                  rows={5}
                  name="message"
                  placeholder="Enter your message..."
                  value={formData.message}
                  onChange={handleChange}
                  className="contact-input resize-none"
                />
              </Field>

              {/* ================= BUTTON ================= */}
              <div className="flex justify-end pt-6">
                <button
                  type="submit"
                  className="
                    rounded-full
                    border
                    border-white/60
                    bg-white/10
                    backdrop-blur
                    px-10
                    py-3
                    text-sm
                    font-semibold
                    uppercase
                    tracking-[0.2em]
                    text-white
                    transition-all
                    duration-500
                    hover:border-[#39FF14]
                    hover:bg-white/20
                    hover:shadow-[0_0_25px_rgba(57,255,20,.35)]
                  "
                >
                  Send Message
                </button>
              </div>

            </form>
          </div>

          {/* ===================================== */}
          {/* VIDEO CARD */}
          {/* ===================================== */}
          <div
            className="
              relative
              overflow-hidden
              rounded-[32px]
              border
              border-white/10
              bg-[#262A2F]
              shadow-[0_25px_70px_rgba(0,0,0,.35)]
              min-h-[500px] lg:min-h-[720px]
            "
          >
            <video
              src="/videos/firepit.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/10" />
          </div>

        </div>
      </div>
    </section>
  );
}

/* ===================================== */
/* FIELD COMPONENT */
/* ===================================== */
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="
        flex
        flex-col
        gap-3
        border-b
        border-white/20
        pb-3
        transition-colors
        duration-300
        hover:border-[#39FF14]/70
        focus-within:border-[#39FF14]
      "
    >
      <label
        className="
          text-xs
          font-bold
          uppercase
          tracking-[0.15em]
          text-white
        "
      >
        {label}
      </label>
      {children}
    </div>
  );
}
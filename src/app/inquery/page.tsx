"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

function replaceSpacesWithHyphens(input: string): string {
  return input.replace(/ /g, "_");
}

export default function InqueryPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !id) return;
    setLoading(true);

    const { data } = await supabase.from("holyfamily").select().eq("id", id);

    if (data && data.length > 0) {
      const rec = data[0];
      sessionStorage.setItem(
        "recordDetail",
        JSON.stringify({
          datebirth: rec.datebirth,
          dateofattendence: rec.dateofattendence,
          dateofgraduation: rec.dateofgraduation,
          degree: rec.degree,
          gender: rec.gender,
          gpa: rec.gpa,
          id: rec.id,
          imgperson: rec.imgperson,
          imgscore: rec.imgscore,
          major: rec.major,
          name: rec.name,
          nationality: rec.nationality,
          registrationnumber: rec.registrationnumber,
          totalcredits: rec.totalcredits,
        })
      );
      toast.success("Inquery Success!!");
      router.push(`/record/${replaceSpacesWithHyphens(rec.name)}`);
    } else {
      toast.error("Inquery Failed. No data!!");
    }

    setLoading(false);
  }

  return (
    <div className="relative w-full h-[500px] sm:h-[550px] md:h-[500px] overflow-hidden bg-gray-900">
      {/* Background Image */}
      <img
        src="/combine.png"
        alt="Holy Family College"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay for readability on mobile */}
      <div className="absolute inset-0 bg-black/50 md:bg-black/30" />

      {/* Form — right-aligned on desktop, centered on mobile */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center md:items-end px-4 md:pr-16 lg:pr-32">
        <form
          onSubmit={onSubmit}
          className="w-full max-w-sm md:max-w-md lg:max-w-lg"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6 text-center md:text-right">
            Check Your Degree Here
          </h1>

          {/* Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-white mb-1">
              Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              className="w-full px-4 py-3 rounded-full text-base bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* ID */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-white mb-1">
              ID <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="Enter your ID"
              required
              className="w-full px-4 py-3 rounded-full text-base bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Button */}
          <div className="flex justify-center md:justify-start">
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 rounded-full text-white font-semibold text-base bg-[#f1c40f] hover:bg-[#e67e22] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Searching..." : "Inquery"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

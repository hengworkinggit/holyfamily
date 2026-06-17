"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { StudentRecord } from "@/types";

function replaceHyphenWithSlash(input: string): string {
  return input.replace(/-/g, "/");
}

export default function RecordDetailPage() {
  const router = useRouter();
  const [record, setRecord] = useState<StudentRecord | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("recordDetail");
    if (stored) {
      setRecord(JSON.parse(stored));
    }
  }, []);

  if (!record) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground mb-4">No record data available.</p>
        <Button variant="outline" onClick={() => router.push("/inquery")}>
          Back to Search
        </Button>
      </div>
    );
  }

  return (
    <div
      className="max-w-[800px] mx-auto bg-white shadow-md mt-8 mb-8 p-5"
      style={{ boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}
    >
      <h1 className="text-center text-[#333] font-bold text-2xl mb-3">
        Student&apos;s Registration Information
      </h1>

      <div className="flex flex-col md:flex-row gap-5">
        <img
          src={record.imgperson}
          alt="Student Photo"
          className="w-[150px] h-[200px] object-cover"
        />
        <table className="w-full border-collapse">
          <tbody>
            {[
              ["Name", record.name],
              ["Gender", record.gender],
              ["Date of Birth", replaceHyphenWithSlash(record.datebirth)],
              ["Nationality", record.nationality],
              ["Registration NO.", record.registrationnumber],
              ["ID/Passport No.", record.id],
              ["Major", record.major],
              ["Degrees Awarded", record.degree],
              ["Total Credits for Completion", record.totalcredits],
              ["Grade Point Average (GPA)", record.gpa],
              [
                "Date of Attendance & Date of Graduation",
                `${replaceHyphenWithSlash(record.dateofattendence)} -- ${replaceHyphenWithSlash(record.dateofgraduation)}`,
              ],
            ].map(([label, value]) => (
              <tr key={label}>
                <th className="p-2.5 text-left border-b border-[#ddd] w-[40%] bg-[#f4f4f4]">
                  {label}
                </th>
                <td className="p-2.5 text-left border-b border-[#ddd] w-[60%]">
                  {value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Separator className="my-4" />

      <div>
        <h3 className="text-lg font-semibold text-primary mb-3">
          Student&apos;s Score Information
        </h3>
        <img src={record.imgscore} alt="Score Sheet" className="max-w-full" />
      </div>

      <div className="mt-6">
        <Button variant="outline" onClick={() => router.push("/inquery")}>
          Back to Search
        </Button>
      </div>
    </div>
  );
}

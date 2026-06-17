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

  const rows: [string, string][] = [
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
  ];

  return (
    <div className="max-w-[800px] mx-auto bg-white shadow-md my-4 md:my-8 mx-4 md:mx-auto p-4 md:p-5 rounded">
      <h1 className="text-center text-[#333] font-bold text-xl md:text-2xl mb-3">
        Student&apos;s Registration Information
      </h1>

      {/* Profile section — stack photo + table on mobile */}
      <div className="flex flex-col items-center md:flex-row md:items-start gap-4 md:gap-5">
        <img
          src={record.imgperson}
          alt="Student Photo"
          className="w-[120px] h-[160px] md:w-[150px] md:h-[200px] object-cover rounded"
        />

        {/* Scrollable table on mobile */}
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse min-w-[300px]">
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label}>
                  <th className="p-2 md:p-2.5 text-left border-b border-[#ddd] w-[40%] bg-[#f4f4f4] text-xs md:text-sm">
                    {label}
                  </th>
                  <td className="p-2 md:p-2.5 text-left border-b border-[#ddd] w-[60%] text-xs md:text-sm break-words">
                    {value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Separator className="my-4" />

      <div>
        <h3 className="text-base md:text-lg font-semibold text-primary mb-3">
          Student&apos;s Score Information
        </h3>
        <img src={record.imgscore} alt="Score Sheet" className="max-w-full rounded" />
      </div>

      <div className="mt-6 flex justify-center md:justify-start">
        <Button variant="outline" onClick={() => router.push("/inquery")} className="w-full sm:w-auto">
          Back to Search
        </Button>
      </div>
    </div>
  );
}

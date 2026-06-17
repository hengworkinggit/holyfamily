"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormGroup } from "@/components/ui/form";
import type { StudentRecord } from "@/types";

export default function InqueryPage() {
  const router = useRouter();
  const [state, setState] = useState({ name: "", id: "" });
  const [record, setRecord] = useState<StudentRecord[] | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const query = supabase.from("holyfamily").select();

    if (state.name) {
      query.or(`name.ilike.%${state.name}%,id.ilike.%${state.name}%`);
    } else if (state.id) {
      query.or(`id.ilike.%${state.id}%,name.ilike.%${state.id}%`);
    } else {
      setLoading(false);
      setError("Please enter a name or ID to search");
      return;
    }

    const { data, error: queryError } = await query;

    if (queryError) {
      setError(queryError.message);
      setRecord(null);
    } else {
      setRecord(data as StudentRecord[]);
    }

    setLoading(false);
  }

  function goToDetail(rec: StudentRecord) {
    const slug = rec.id.replace(/\//g, "-");
    sessionStorage.setItem("recordDetail", JSON.stringify(rec));
    router.push(`/record/${slug}`);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">Inquery Degree</h1>
      <p className="text-muted-foreground mb-8 text-lg">
        Search for a student record by name or ID.
      </p>

      <Form onSubmit={onSubmit} className="mb-8">
        <FormGroup label="Student Name or ID">
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Enter student name or ID..."
              value={state.name}
              onChange={(e) =>
                setState({ ...state, name: e.target.value, id: e.target.value })
              }
              className="max-w-md rounded-full"
              autoComplete="off"
            />
            <Button type="submit" disabled={loading} size="sm">
              {loading ? "Searching..." : "Search"}
            </Button>
          </div>
        </FormGroup>
      </Form>

      {error && (
        <p className="text-destructive text-sm mb-4">{error}</p>
      )}

      {record && record.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="p-3 text-left border-b bg-muted font-semibold">
                  Name
                </th>
                <th className="p-3 text-left border-b bg-muted font-semibold">
                  ID
                </th>
                <th className="p-3 text-left border-b bg-muted font-semibold">
                  Major
                </th>
                <th className="p-3 text-left border-b bg-muted font-semibold">
                  Degree
                </th>
                <th className="p-3 text-left border-b bg-muted font-semibold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {record.map((rec, i) => (
                <tr key={i} className="hover:bg-muted/50">
                  <td className="p-3 border-b">{rec.name}</td>
                  <td className="p-3 border-b">{rec.id}</td>
                  <td className="p-3 border-b">{rec.major}</td>
                  <td className="p-3 border-b">{rec.degree}</td>
                  <td className="p-3 border-b">
                    <Button
                      variant="link"
                      size="xs"
                      onClick={() => goToDetail(rec)}
                    >
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {record && record.length === 0 && (
        <p className="text-muted-foreground">No records found.</p>
      )}
    </div>
  );
}

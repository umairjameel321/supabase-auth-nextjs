"use client";
import { useState } from "react";
import { createClient } from "@/utils/supabase/server";

export default function WorkModal({ onClose, onSaved }: any) {
  const supabase = createClient();  // ✅
  const [form, setForm] = useState({ job_title: "", company: "", start_date: "", end_date: "", description: "" });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    // await supabase.from("work_experience").insert(form);
    // onSaved();
    // onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-96 space-y-4">
        <h3 className="font-semibold text-lg">Add Work Experience</h3>
        <input name="job_title" placeholder="Job Title" className="w-full border p-2"
          value={form.job_title} onChange={handleChange} />
        <input name="company" placeholder="Company" className="w-full border p-2"
          value={form.company} onChange={handleChange} />
        <input type="date" name="start_date" className="w-full border p-2"
          value={form.start_date} onChange={handleChange} />
        <input type="date" name="end_date" className="w-full border p-2"
          value={form.end_date} onChange={handleChange} />
        <textarea name="description" placeholder="Description" className="w-full border p-2"
          value={form.description} onChange={handleChange}></textarea>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border rounded-md">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 bg-green-600 text-white rounded-md">Save</button>
        </div>
      </div>
    </div>
  );
}

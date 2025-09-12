"use client";
import { useState } from "react";
import { createClient } from "@/utils/supabase/server";

export default function PersonalInfoModal({ onClose, initialData, onSaved }: any) {
  const supabase = createClient();  // ✅
  const [form, setForm] = useState(initialData || {});

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    // if (initialData) {
    //   await supabase.from("personal_info").update(form).eq("id", initialData.id);
    // } else {
    //   await supabase.from("personal_info").insert(form);
    // }
    // onSaved();
    // onClose();
  };

  return (
     <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-96 space-y-4">
        <h3 className="font-semibold text-lg">Edit Personal Info</h3>
        <input name="full_name" placeholder="Full Name" className="w-full border p-2"
          value={form.full_name || ""} onChange={handleChange} />
        <input name="email" placeholder="Email" className="w-full border p-2"
          value={form.email || ""} onChange={handleChange} />
        <input name="phone" placeholder="Phone" className="w-full border p-2"
          value={form.phone || ""} onChange={handleChange} />
        <input name="address" placeholder="Address" className="w-full border p-2"
          value={form.address || ""} onChange={handleChange} />
        <input name="city" placeholder="City" className="w-full border p-2"
          value={form.city || ""} onChange={handleChange} />
        <input name="country" placeholder="Country" className="w-full border p-2"
          value={form.country || ""} onChange={handleChange} />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border rounded-md">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-md">Save</button>
        </div>
      </div>
    </div>
  );
}

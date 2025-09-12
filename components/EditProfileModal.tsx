"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function EditProfileModal({
  data,
  email,
  onClose,
  onSaved,
}: {
  data: any;
  email: string | undefined;
  onClose: () => void;
  onSaved: (updated: any) => void;
}) {
  const [form, setForm] = useState({
    name: data?.name || "",
    phone: data?.phone || "",
    address: data?.address || "",
    city: data?.city || "",
    state: data?.state || "",
    dob: data?.dob || "2024-12-12",
    skills: data?.skills || "",
    currentSalary: data?.currentSalary || "00",
    expectedSalary: data?.expectedSalary || "00",
  });

  const supabase = createClient();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!email) return;

    const { data: updated, error } = await supabase
      .from("candidates")
      .upsert(
        { ...form, email },
        { onConflict: "email" } // ✅ agar email already hoga toh update karega
      )
      .select()
      .single();

    if (error) {
      console.error(error);
      return;
    }

    onSaved(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg shadow-lg">
        <h2 className="text-xl font-bold mb-4">Edit Profile</h2>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Full Name" name="name" value={form.name} onChange={handleChange} />
          <Input label="Phone Number" name="phone" value={form.phone} onChange={handleChange} />
          <Input label="Address" name="address" value={form.address} onChange={handleChange} />
          <Input label="City" name="city" value={form.city} onChange={handleChange} />
          <Input label="State" name="state" value={form.state} onChange={handleChange} />
          <Input label="Date of Birth" name="dob" value={form.dob} onChange={handleChange} />
          <Input label="Skills" name="skills" value={form.skills} onChange={handleChange} />
          <Input label="Current Salary" name="currentSalary" value={form.currentSalary} onChange={handleChange} />
          <Input label="Expected Salary" name="expectedSalary" value={form.expectedSalary} onChange={handleChange} />
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            className="px-4 py-2 bg-gray-200 rounded-md"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-md"
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  name,
  value,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-gray-600">{label}</label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        className="border rounded-md px-2 py-1 text-sm"
      />
    </div>
  );
}

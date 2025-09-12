"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";
import EditProfileModal from "@/components/EditProfileModal";

export default function CandidateForm() {
  const [user, setUser] = useState<User | null>(null);
  const [personalDetails, setPersonalDetails] = useState<any>(null);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient();
      const { data: userData } = await supabase.auth.getUser();

      if (userData?.user) {
        setUser(userData.user);

        // fetch candidates table
        const { data, error } = await supabase
          .from("candidates")
          .select("*")
          .eq("id", userData.user.id)
          .single();

        if (!error && data) {
          setPersonalDetails(data);
        }
      }
    };

    fetchData();
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-white">
      <div className="layout-container flex h-full grow flex-col">
        {/* Profile Section */}
        <div className="px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            <div className="flex flex-wrap justify-between gap-3 p-4">
              <p className="text-[#111418] text-[32px] font-bold">My Profile</p>
            </div>

            {/* Personal Info */}
            <h2 className="text-[#111418] text-[22px] font-bold px-4 pb-3 pt-5">
              Personal Information
            </h2>
            <div className="p-4 grid grid-cols-2">
              <InfoField label="Full Name" value={personalDetails?.name} />
              <InfoField
                label="Email"
                value={personalDetails?.email || user?.email}
              />
              <InfoField label="Phone Number" value={personalDetails?.phone} />
              <InfoField label="Address" value={personalDetails?.address} />
              <InfoField label="City" value={personalDetails?.city} />
              <InfoField label="State" value={personalDetails?.state} />
              <InfoField label="Date of Birth" value={personalDetails?.dob} />
              <InfoField
                label="Current Salary"
                value={personalDetails?.currentSalary}
              />
              <InfoField
                label="Expected Salary"
                value={personalDetails?.expectedSalary}
              />
              <InfoField label="Skills" value={personalDetails?.skills} />
            </div>

            <div className="flex px-4 py-3 justify-end">
              <button
                className="flex min-w-[84px] h-10 px-4 rounded-lg bg-[#f0f2f5] text-sm font-bold text-[#111418]"
                onClick={() => setOpenModal(true)}
              >
                Edit Profile
              </button>
            </div>

            {/* Work Experience Section */}
            {user?.id && <WorkExperienceSection userId={user.id} />}
          </div>
        </div>
      </div>

      {/* Modal */}
      {openModal && (
        <EditProfileModal
          data={personalDetails}
          email={user?.email}
          onClose={() => setOpenModal(false)}
          onSaved={(updated) => setPersonalDetails(updated)}
        />
      )}
    </div>
  );
}

function InfoField({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex flex-col gap-1 border-t border-[#dbe0e6] py-4 pr-2">
      <p className="text-[#60758a] text-sm">{label}</p>
      <p className="text-[#111418] text-sm">{value || "Not Provided"}</p>
    </div>
  );
}

/* -------------------------
   Work Experience Section
-------------------------- */
function WorkExperienceSection({ userId }: { userId: string }) {
  const supabase = createClient();
  const [workExp, setWorkExp] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (userId) fetchWorkExp();
  }, [userId]);

  const fetchWorkExp = async () => {
    const { data, error } = await supabase
      .from("work_exp")
      .select("*")
      .eq("candidate_id", userId) // ✅ user_id ke basis pe fetch
      // .order("start_date", { ascending: false });
      console.log(data, "fetched workig data")

    if (!error) setWorkExp(data || []);
  };

  const handleSaved = () => {
    setShowModal(false);
    fetchWorkExp();
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("work_exp").delete().eq("id", id);
    if (!error) {
      fetchWorkExp();
    }
  };

  return (
    <div className="mt-8 px-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-[#111418] text-[22px] font-bold">Work Experience</h2>
        <button
          onClick={() => setShowModal(true)}
          className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm"
        >
          + Add
        </button>
      </div>

      {workExp.length === 0 ? (
        <p className="text-sm text-gray-500">No work experience added yet.</p>
      ) : (
        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Company</th>
              <th className="p-2 border">Role</th>
              <th className="p-2 border">Start Date</th>
              <th className="p-2 border">End Date</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {workExp.map((exp) => (
              <tr key={exp.id}>
                <td className="p-2 border">{exp.company}</td>
                <td className="p-2 border">{exp.role}</td>
                <td className="p-2 border">
                  {new Date(exp.start_date).toLocaleDateString()}
                </td>
                <td className="p-2 border">
                  {exp.end_date
                    ? new Date(exp.end_date).toLocaleDateString()
                    : "Present"}
                </td>
                <td className="p-2 border">{exp.description || "-"}</td>
                <td className="p-2 border text-center">
                  <button
                    onClick={() => handleDelete(exp.id)}
                    className="px-2 py-1 bg-red-500 text-white rounded text-xs"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && (
        <WorkExpModal
          userId={userId}
          onClose={() => setShowModal(false)}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}

function WorkExpModal({
  userId,
  onClose,
  onSaved,
}: {
  userId: string;
  onClose: () => void;
  onSaved: () => void;
}) {
  const supabase = createClient();
  const [form, setForm] = useState({
    company: "",
    role: "",
    start_date: "",
    end_date: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    const { error } = await supabase.from("work_exp").insert({
      ...form,
      candidate_id: userId, // ✅ ab user_id save hoga
    });

    if (error) {
      console.error(error);
      return;
    }

    onSaved();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg shadow-lg">
        <h2 className="text-xl font-bold mb-4">Add Work Experience</h2>

        <div className="grid grid-cols-2 gap-4">
          <Input label="Company" name="company" value={form.company} onChange={handleChange} />
          <Input label="Role" name="role" value={form.role} onChange={handleChange} />
          <Input label="Start Date" name="start_date" value={form.start_date} onChange={handleChange} type="date" />
          <Input label="End Date" name="end_date" value={form.end_date} onChange={handleChange} type="date" />
        </div>

        <div className="mt-4">
          <label className="text-sm text-gray-600">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="border rounded-md px-2 py-1 text-sm w-full"
          />
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button className="px-4 py-2 bg-gray-200 rounded-md" onClick={onClose}>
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
  type = "text",
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-gray-600">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="border rounded-md px-2 py-1 text-sm"
      />
    </div>
  );
}

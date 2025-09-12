"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";

// Modal for adding applied job
function AddAppliedJobModal({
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
    job_title: "",
    company: "",
    applied_date: "",
    status: "Pending",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setLoading(true);
    const { error } = await supabase.from("job_applications").insert([
      {
        candidate_id: userId,
        job_title: form.job_title,
        company: form.company,
        applied_date: form.applied_date,
        status: form.status,
      },
    ]);
    setLoading(false);
    if (!error) {
      onSaved();
      onClose();
    } else {
      alert("Error saving applied job: " + error.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-[400px]">
        <h2 className="text-lg font-bold mb-4">Add Applied Job</h2>
        <input
          type="text"
          name="job_title"
          placeholder="Job Title"
          value={form.job_title}
          onChange={handleChange}
          className="w-full border p-2 mb-2 rounded"
        />
        <input
          type="text"
          name="company"
          placeholder="Company"
          value={form.company}
          onChange={handleChange}
          className="w-full border p-2 mb-2 rounded"
        />
        <label className="text-sm">Applied Date</label>
        <input
          type="date"
          name="applied_date"
          value={form.applied_date}
          onChange={handleChange}
          className="w-full border p-2 mb-2 rounded"
        />
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full border p-2 mb-2 rounded"
        >
          <option value="Pending">Pending</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <div className="flex justify-end mt-4 gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ------------------- Main Page -------------------
export default function AppliedJobsPage() {
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);
  const [jobs, setJobs] = useState<any[]>([]);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
  const { data: userData } = await supabase.auth.getUser();

  if (userData?.user) {
    setUser(userData.user);

    const { data, error } = await supabase
      .from("job_applications")
      .select(`
        id,
        application_date,
        status,
        jobs (
          title,
          company:company_profile(name)
        )
      `)
      .eq("candidate_id", userData.user.id);

    if (error) {
      console.error("Error fetching jobs:", error.message);
      return;
    }

    if (data) setJobs(data);
  }
};
    fetchData();
  }, []);

  const refreshJobs = async () => {
    if (!user) return;
    const { data } = await supabase
      .from("job_applications")
      .select("*")
      .eq("candidate_id", user.id)
      // .order("applied_date", { ascending: false });
    if (data) setJobs(data);
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Applied Jobs</h1>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2 border">Job Title</th>
            <th className="p-2 border">Company</th>
            <th className="p-2 border">Applied Date</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <tr key={job.id}>
                <td className="p-2 border">{job.jobs?.title}</td>
                <td className="p-2 border">{job.jobs?.company?.name}</td>
                <td className="p-2 border">
                  {new Date(job.application_date).toLocaleDateString()}
                </td>
                <td className="p-2 border">{job.status}</td>
            </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="p-4 text-center text-gray-500">
                No applied jobs yet
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* <div className="flex justify-end mt-4">
        <button
          onClick={() => setOpenModal(true)}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Add Applied Job
        </button>
      </div> */}

      {openModal && user && (
        <AddAppliedJobModal
          userId={user.id}
          onClose={() => setOpenModal(false)}
          onSaved={refreshJobs}
        />
      )}
    </div>
  );
}

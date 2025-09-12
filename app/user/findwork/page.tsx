"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";

export default function CandidateForm() {
  const [user, setUser] = useState<User | null>(null);
  const [form, setForm] = useState({
    name: "",
    address: "",
    skills: "",
    previous_job: "",
    current_salary: "",
    expected_salary: "",
    profile_pic: null as File | null,
    pan_card: null as File | null,
    aadhar_card: null as File | null,
  });

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient();
      const { data: userData } = await supabase.auth.getUser();

      if (userData?.user) {
        setUser(userData.user);

        const { data, error } = await supabase
          .from("candidates")
          .select("*")
          .eq("email", userData.user.email)
          .single();

        if (!error && data) {
          setForm((prev) => ({
            ...prev,
            name: data.name || "",
            address: data.address || "",
            skills: data.skills || "",
            previous_job: data.previous_job || "",
            current_salary: data.current_salary?.toString() || "",
            expected_salary: data.expected_salary?.toString() || "",
          }));
        }
      }
    };

    fetchData();
  }, []);

  // form input handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, files } = e.target as HTMLInputElement;
    if (files && files.length > 0) {
      setForm((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // upload helper
  const uploadFile = async (file: File, field: string) => {
    const supabase = createClient();
    const filePath = `${user?.email}/${field}-${Date.now()}`;
    const { data, error } = await supabase.storage
      .from("documents")
      .upload(filePath, file, { upsert: true });

    if (error) {
      console.error(`Error uploading ${field}:`, error);
      return null;
    }

    const { data: urlData } = supabase.storage
      .from("documents")
      .getPublicUrl(data.path);
    return urlData.publicUrl;
  };

  // save candidate profile
  const handleSubmit = async () => {
    const supabase = createClient();

    const profile_pic_url = form.profile_pic
      ? await uploadFile(form.profile_pic, "profile_pic")
      : null;
    const pan_card_url = form.pan_card
      ? await uploadFile(form.pan_card, "pan_card")
      : null;
    const aadhar_card_url = form.aadhar_card
      ? await uploadFile(form.aadhar_card, "aadhar_card")
      : null;

    const { error } = await supabase.from("candidates").upsert({
      email: user?.email,
      name: form.name,
      address: form.address,
      skills: form.skills,
      previous_job: form.previous_job,
      current_salary: Number(form.current_salary),
      expected_salary: Number(form.expected_salary),
      ...(profile_pic_url && { profile_pic: profile_pic_url }),
      ...(pan_card_url && { pan_card: pan_card_url }),
      ...(aadhar_card_url && { aadhar_card: aadhar_card_url }),
    });

    if (error) {
      console.error("Error saving profile:", error);
      alert("Error saving profile.");
    } else {
      alert("Profile saved successfully!");
    }
  };

  // ----------------- Jobs Section -------------------
  interface Job {
    id: number;
    title: string;
    location: string;
    image: string;
    job_type: string;
    category: string;
    type: string;
    description: string;
    salary_range: string;
    experience: string;
    skills: string[];
  }

  const [jobList, setJobList] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [loadingId, setLoadingId] = useState<number | null>(null);

  const [filters, setFilters] = useState({
    title: "",
    salary: "",
    category: "",
    location: "",
    languages: "",
    qualifications: "",
    experience: "",
  });

  useEffect(() => {
    const fetchJobs = async () => {
      const supabase = createClient();
      const { data, error } = await supabase.from("jobs").select("*");
      if (!error && data) {
        setJobList(data);
        setFilteredJobs(data);
      }
    };
    fetchJobs();
  }, []);

  // filter logic
  useEffect(() => {
    const result = jobList.filter((job) => {
      return (
        (job.title || "")
          .toLowerCase()
          .includes((filters.title || "").toLowerCase()) &&
        (job.location || "")
          .toLowerCase()
          .includes((filters.location || "").toLowerCase()) &&
        (job.category || "")
          .toLowerCase()
          .includes((filters.category || "").toLowerCase()) &&
        (job.experience || "")
          .toLowerCase()
          .includes((filters.experience || "").toLowerCase())
      );
    });
    setFilteredJobs(result);
  }, [filters, jobList]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // apply job handler
  const handleApply = async (jobId: number) => {
    if (!user) {
      alert("Please login first to apply.");
      return;
    }

    setLoadingId(jobId);
    const supabase = createClient();

    const { error } = await supabase.from("job_applications").insert({
      job_id: jobId,
      candidate_id: user.id,
      // applied_at: new Date().toISOString(),
    });

    setLoadingId(null);

    if (error) {
      console.error("Error applying:", error);
      alert("Failed to apply job.");
    } else {
      alert("Job applied successfully!");
    }
  };

  return (
    <>
      {/* Filter Area */}
      <div className="job-filter-area pt-100 container">
        <form>
          <div className="row">
            {[
              { name: "title", placeholder: "e.g UI/UX Design" },
              { name: "age", placeholder: "Filter By Age" },
              { name: "category", placeholder: "Filter By Category" },
              { name: "location", placeholder: "Filter By Location" },
              { name: "languages", placeholder: "Filter By Languages" },
              { name: "qualifications", placeholder: "Filter By Qualifications" },
              { name: "experience", placeholder: "Filter By Experiences" },
            ].map(({ name, placeholder }, idx) => (
              <div className="col-sm-6 col-lg-3" key={idx}>
                <div className="form-group">
                  <input
                    type="text"
                    name={name}
                    className="form-control"
                    placeholder={placeholder}
                    value={filters[name as keyof typeof filters]}
                    onChange={handleFilterChange}
                  />
                </div>
              </div>
            ))}
          </div>
        </form>
      </div>

      {/* Job Count Header */}
      <div className="job-showing-area container">
        <div className="container">
          <h4>
            Showing 1 - {filteredJobs.length} of {filteredJobs.length} results
          </h4>
        </div>
      </div>

      {/* Job Cards */}
      <div className="employer-area two pb-100 container">
        <div className="container">
          <div className="row">
            {filteredJobs.map((job) => (
              <div className="col-lg-6" key={job.id}>
                <div className="employer-item">
                  <a href="#">
                    <img src={job.image} alt="Employer" />
                    <h3 className="mt-3">{job.title}</h3>
                    <ul>
                      <li>
                        <i className="flaticon-send"></i> {job.location}
                      </li>
                      <li>
                        <span>{job.salary_range}</span>
                      </li>
                      <li>
                        <span>{job.experience}</span>
                      </li>
                    </ul>
                    <p>{job.description}</p>
                    <span className="span-one">
                      {job.skills.map((skill, idx) => (
                        <span key={idx} className="badge bg-secondary me-1">
                          {skill}
                        </span>
                      ))}
                    </span>
                    <span className="span-two">{job.job_type}</span>
                  </a>
                  <div className="mt-3">
                    <button
                      onClick={() => handleApply(job.id)}
                      disabled={loadingId === job.id}
                      className="btn btn-primary"
                    >
                      {loadingId === job.id ? "Applying..." : "Apply Job"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Placeholder */}
          <div className="pagination-area">
            <ul>
              <li>
                <a href="#">Prev</a>
              </li>
              <li>
                <a href="#">1</a>
              </li>
              <li>
                <a href="#">2</a>
              </li>
              <li>
                <a href="#">3</a>
              </li>
              <li>
                <a href="#">Next</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

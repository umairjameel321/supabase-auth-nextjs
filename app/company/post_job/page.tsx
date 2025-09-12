'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

export default function PostJobPage() {
  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
    experience: '',
    location: '',
    salary: '',
    // contact_email: '',
    skills: [] as string[],
  });

  const [companyData, setCompanyData] = useState<any>(null);
  const router = useRouter();
  const supabase = createClient();

  const skillsOptions = [
    'Fancy', 'Round', 'Sheet',
    '4p/Bruting', 'Sorting', 'Laser',
    'Marking', 'Sering', 'Galaxy', 'Mapping',
  ];

  useEffect(() => {
    const fetchCompanyData = async () => {
      const { data: userData } = await supabase.auth.getUser();
      const companyId = userData?.user?.user_metadata?.company_id;

      if (!companyId) {
        console.warn("No company_id found in user metadata.");
        return;
      }

      console.log(companyId, "company id");
      const { data, error } = await supabase
        .from('company_profile')
        .select('*')
        .eq('id', companyId)
        .single();

      if (!error && data) {
        setCompanyData(data);
        console.log(data, "Company data loaded using company_id");
      } else {
        console.error('Company not found for ID:', companyId);
      }



    };

    fetchCompanyData();
  }, []);

  console.log(companyData, "company data 1")


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSkillChange = (skill: string, checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      skills: checked
        ? [...prev.skills, skill]
        : prev.skills.filter((s) => s !== skill),
    }));
  };

  const allFieldsFilled =
    form.title &&
    form.category &&
    form.description &&
    form.experience &&
    form.location &&
    form.salary &&

    form.skills.length > 0;

  const handleSubmit = async () => {
    if (!allFieldsFilled || !companyData) return;

    const { error } = await supabase.from('jobs').insert([
      {
        // id: `job-${Date.now()}`,
        company_id: companyData.id,
        title: form.title,
        description: form.description,
        skills: form.skills,
        job_type: form.category,
        salary: form.salary,
        experience: form.experience,
        // contact_email: form.contact_email,
        location: form.location,
        // expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // +30 days
        // created_at: new Date(),
        is_active: true,
      },
    ]);

    if (error) {
      alert('Failed to post job.');
      console.error(error);
    } else {
      alert('Job posted successfully!');
      router.push('/company/companyProfile');
    }
  };

  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col w-[512px] max-w-[512px] py-5 max-w-[960px] flex-1">
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <p className="text-[#171512] tracking-light text-[32px] font-bold leading-tight min-w-72">
            Post a job
          </p>
        </div>

        {/* Fields */}
        <Field label="Job title" name="title" value={form.title} onChange={handleChange} placeholder="e.g. Goldsmith" />
        <SelectField
          label="Job category"
          name="category"
          value={form.category}
          onChange={handleChange}
          options={['Full Time', 'Part Time', 'Remote', 'Freelance']}
        />
        <TextAreaField
          label="Job description"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe the responsibilities, requirements, and benefits of the role"
        />
        <SelectField
          label="Experience level"
          name="experience"
          value={form.experience}
          onChange={handleChange}
          options={['0-1 Years', '1-3 Years', '3-5 Years', '5+ Years']}
        />
        <Field label="Location" name="location" value={form.location} onChange={handleChange} placeholder="e.g. Surat, Gujarat" />
        <Field label="Salary/Wage" name="salary" value={form.salary} onChange={handleChange} placeholder="₹30,000 - ₹50,000 per month" />
        {/* <Field label="Contact Email" name="contact_email" value={form.contact_email} onChange={handleChange} placeholder="e.g. hr@company.com" /> */}

        {/* Multi Skill Select */}
        <div className="flex max-w-[480px] flex-wrap gap-2 px-4 py-3">
          <label className="flex flex-col w-full">
            <p className="text-[#171512] text-base font-medium leading-normal pb-2">Skills</p>
            <div className="grid grid-cols-2 gap-2">
              {skillsOptions.map((skill) => (
                <label key={skill} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={form.skills.includes(skill)}
                    onChange={(e) => handleSkillChange(skill, e.target.checked)}
                  />
                  <span>{skill}</span>
                </label>
              ))}
            </div>
          </label>
        </div>

        {/* Submit */}
        <div className="flex px-4 py-3 justify-end">
          <button
            onClick={handleSubmit}
            disabled={!allFieldsFilled}
            className={`flex min-w-[84px] max-w-[480px] items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${allFieldsFilled ? 'bg-[#ecdcbf] cursor-pointer' : 'bg-gray-300 cursor-not-allowed'
              } text-[#171512] text-sm font-bold leading-normal tracking-[0.015em]`}
          >
            <span className="truncate">Post Job</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// Reusable components

const Field = ({ label, name, value, onChange, placeholder }: any) => (
  <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
    <label className="flex flex-col min-w-40 flex-1">
      <p className="text-[#171512] text-base font-medium leading-normal pb-2">{label}</p>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="form-input flex w-full min-w-0 flex-1 rounded-xl border border-[#e4e1dd] h-14 p-[15px] text-base text-[#171512] bg-white placeholder:text-[#827968] focus:outline-0 focus:ring-0 focus:border-[#e4e1dd]"
      />
    </label>
  </div>
);

const TextAreaField = ({ label, name, value, onChange, placeholder }: any) => (
  <div className="flex max-w-[480px] flex-wrap gap-4 px-4 py-3">
    <label className="flex flex-col min-w-40 flex-1">
      <p className="text-[#171512] text-base font-medium leading-normal pb-2">{label}</p>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="form-input flex w-full min-w-0 flex-1 rounded-xl border border-[#e4e1dd] min-h-36 p-[15px] text-base text-[#171512] bg-white placeholder:text-[#827968] focus:outline-0 focus:ring-0 focus:border-[#e4e1dd]"
      ></textarea>
    </label>
  </div>
);

const SelectField = ({ label, name, value, onChange, options }: any) => (
  <div className="flex max-w-[480px] flex-wrap gap-4 px-4 py-3">
    <label className="flex flex-col min-w-40 flex-1">
      <p className="text-[#171512] text-base font-medium leading-normal pb-2">{label}</p>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="form-input flex w-full min-w-0 flex-1 rounded-xl border border-[#e4e1dd] h-14 p-[15px] text-base text-[#171512] bg-white focus:outline-0 focus:ring-0 focus:border-[#e4e1dd]"
      >
        <option value="">Select {label}</option>
        {options.map((opt: string, i: number) => (
          <option key={i} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  </div>
);

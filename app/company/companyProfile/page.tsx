'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { User } from '@supabase/supabase-js';

export default function CompanyProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [companyData, setCompanyData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'about' | 'jobs' | 'people'>('about');
  const [jobs, setJobs] = useState<any[]>([]);
  const [candidateId, setCandidateId] = useState<string | null>(null);
  const [appliedJobIds, setAppliedJobIds] = useState<number[]>([]);

  useEffect(() => {
    const fetchCompanyData = async () => {
      const supabase = createClient();
      const { data: userData } = await supabase.auth.getUser();
      const companyId = userData?.user?.user_metadata?.company_id;

      if (!userData?.user) {
        console.warn("No user data found.");
        return;
      }
      if (!companyId) {
      console.warn("No company_id in user metadata.");
      return;
  } 

      if (userData?.user) {
        setUser(userData.user);

        const { data: company, error: companyError } = await supabase
          .from('company_profile')
          .select('*')
          .eq('id', companyId) // <-- replace with dynamic email if needed
          .single();

        if (!companyError && company) {
          setCompanyData(company);
          console.log(company, "company data")

          // fetch jobs by company_id
          const { data: jobData } = await supabase
            .from('jobs')
            .select('*')
            .eq('company_id', company.id);
          setJobs(jobData || []);
          console.log(jobData, "posted job")
        }

        const { data: candidate, error: candidateError } = await supabase
          .from('candidates')
          .select('*')
          .eq('email', userData.user.email)
          .single();

        if (!candidateError && candidate) {
          setCandidateId(candidate.id);

          const { data: applications, error: appsError } = await supabase
            .from('job_application')
            .select('job_id')
            .eq('candidate_id', candidate.id);

          if (!appsError && applications) {
            setAppliedJobIds(applications.map((a) => a.job_id));
          }
        }
      }
    };

    fetchCompanyData();
  }, []);

  const handleApply = async (jobId: number) => {
    if (!candidateId) {
      alert("Please log in as a candidate to apply.");
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.from('job_applications').insert({
      candidate_id: candidateId,
      job_id: jobId,
      status: null,
    });

    if (error) {
      console.error("Error applying for job:", error);
      alert("Failed to apply. Please try again.");
    } else {
      setAppliedJobIds((prev) => [...prev, jobId]);
      alert("Application submitted successfully!");
    }
  };

  if (!companyData) {
    return <p className="text-center mt-10 text-gray-500">Loading company profile...</p>;
  }

  const renderTabContent = () => {
    if (activeTab === 'about') {
      return (
        <div className="px-4 pt-4">
          <h3 className="text-[#171512] text-base font-medium pb-2">About Company</h3>
          <p className="text-[#827968] text-base leading-relaxed">{companyData.description}</p>
          <p className="text-[#827968] text-base leading-relaxed mt-2">
            <strong>Email:</strong> {companyData.email}<br />
            <strong>Phone:</strong> {companyData.phone}<br />
            <strong>Address:</strong> {companyData.location}
          </p>
        </div>
      );
    } else if (activeTab === 'jobs') {
      return (
        <>
          <h2 className="text-[#171512] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
            Jobs ({jobs.length})
          </h2>
          {jobs.map((job, index) => (
            <div className="p-4" key={index}>
              <div className="flex items-stretch justify-between gap-4 rounded-xl">
                <div className="flex flex-[2_2_0px] flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <p className="text-[#827968] text-sm font-normal leading-normal">Posted recently</p>
                    <p className="text-[#171512] text-base font-bold leading-tight">{job.title}</p>
                    <p className="text-[#827968] text-sm font-normal leading-normal">{job.location}</p>
                  </div>
                  <button
                    onClick={() => handleApply(job.id)}
                    disabled={appliedJobIds.includes(job.id)}
                    className={`flex min-w-[84px] max-w-[480px] items-center justify-center overflow-hidden rounded-full h-8 px-4 flex-row-reverse ${appliedJobIds.includes(job.id)
                        ? 'bg-gray-300 text-gray-700 cursor-default'
                        : 'bg-[#f4f3f1] text-[#171512] cursor-pointer'
                      } text-sm font-medium leading-normal w-fit`}
                  >
                    <span className="truncate">
                      {appliedJobIds.includes(job.id) ? 'Applied' : 'Apply'}
                    </span>
                  </button>
                </div>
                <div
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl flex-1"
                  style={{ backgroundImage: `url('${job.image || 'https://via.placeholder.com/150'}')` }}
                />
              </div>
            </div>
          ))}
        </>
      );
    } else if (activeTab === 'people') {
      return (
        <div className="px-4 pt-4">
          <h3 className="text-[#171512] text-base font-medium pb-2">Our Team</h3>
          <p className="text-[#827968] text-base leading-relaxed">
            Meet our talented team of gemologists, designers, and support staff who power the company.
          </p>
        </div>
      );
    }
  };

  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex p-4">
          <div className="flex w-full flex-col gap-4 md:flex-row md:justify-between">
            <div className="flex gap-4">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-xl min-h-32 w-32"
                style={{ backgroundImage: `url('${companyData.logo_url || 'https://via.placeholder.com/150'}')` }}
              />
              <div className="flex flex-col">
                <p className="text-[#171512] text-[22px] font-bold leading-tight tracking-[-0.015em]">
                  {companyData.name}
                </p>
                <p className="text-[#827968] text-base font-normal">Jewellery Manufacturing</p>
                <p className="text-[#827968] text-base font-normal">
                  51-200 employees · 1000+ on ArtisanConnect
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="pb-3">
          <div className="flex border-b border-[#e4e1dd] px-4 gap-8">
            {['about', 'jobs', 'people'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as 'about' | 'jobs' | 'people')}
                className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 ${activeTab === tab
                    ? 'border-b-[#171512] text-[#171512]'
                    : 'border-b-transparent text-[#827968]'
                  }`}
              >
                <p className="text-sm font-bold leading-normal tracking-[0.015em] capitalize">
                  {tab}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </div>
  );
}
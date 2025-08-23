'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';


export default function CompanyRegistrationPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    description: '',
    // role: ''
  });

  const [loading, setLoading] = useState(false);
  const router = useRouter();


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const supabase = createClient();

    const { data, error } = await supabase.from('company_profile').insert([formData]).select().single();

    setLoading(false);

    if (error) {
      console.error('Insert error:', error.message);
      alert('Failed to register company. Please try again.');
    } else {
      alert('Company registered successfully!');
      setFormData({ name: '', email: '', phone: '', location: '', description: '',  });
      router.push('/company/companyProfile');
    }

    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userData?.user && data) {
      await supabase.auth.updateUser({
        data: { company_id: data.id },
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="px-40 flex flex-1 justify-center py-5">
        <div className="layout-content-container flex flex-col w-[512px] max-w-[512px] py-5 max-w-[960px] flex-1">
          <div className="flex flex-wrap justify-between gap-3 p-4">
            <p className="text-[#121416] tracking-light text-[32px] font-bold leading-tight min-w-72">Enter Your Company Details</p>
          </div>
          <div className="col-12 col-md-12">
            <form onSubmit={handleSubmit}>
              <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-[#121416] text-base font-medium leading-normal pb-2">Company Name</p>
                  <input
                    name="name"
                    placeholder="Enter your company name"
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#121416] 
            focus:outline-0 focus:ring-0 border border-[#dde0e3] bg-white focus:border-[#dde0e3] h-14 
            placeholder:text-[#6a7581] p-[15px] text-base font-normal leading-normal"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-[#121416] text-base font-medium leading-normal pb-2">Contact Email</p>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter contact email"
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#121416]
            focus:outline-0 focus:ring-0 border border-[#dde0e3] bg-white focus:border-[#dde0e3] h-14 
            placeholder:text-[#6a7581] p-[15px] text-base font-normal leading-normal"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-[#121416] text-base font-medium leading-normal pb-2">Contact Phone</p>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter contact phone"
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#121416]
            focus:outline-0 focus:ring-0 border border-[#dde0e3] bg-white focus:border-[#dde0e3] h-14 
            placeholder:text-[#6a7581] p-[15px] text-base font-normal leading-normal"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-[#121416] text-base font-medium leading-normal pb-2">Company Address</p>
                  <input
                    name="location"
                    placeholder="Enter company address"
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#121416]
            focus:outline-0 focus:ring-0 border border-[#dde0e3] bg-white focus:border-[#dde0e3] h-14 
            placeholder:text-[#6a7581] p-[15px] text-base font-normal leading-normal"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                <label className="flex flex-col min-w-40 flex-1">
                  <p className="text-[#121416] text-base font-medium leading-normal pb-2">Company Description</p>
                  <textarea
                    name="description"
                    placeholder="Describe your company"
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#121416]
            focus:outline-0 focus:ring-0 border border-[#dde0e3] bg-white focus:border-[#dde0e3] min-h-36 
            placeholder:text-[#6a7581] p-[15px] text-base font-normal leading-normal"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  ></textarea>
                </label>
              </div>

              <div className="flex px-4 py-3">
                <button
                  type="submit"
                  className="flex min-w-[84px] max-w-[300px] cursor-pointer items-center justify-center overflow-hidden 
          rounded-xl h-10 px-4 flex-1 bg-[#dce7f3] text-[#121416] text-sm font-bold leading-normal tracking-[0.015em]"
                  disabled={loading}
                >
                  <span className="truncate">{loading ? 'Submitting...' : 'Register'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

    </div>
  );
}
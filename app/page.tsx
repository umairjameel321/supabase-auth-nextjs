// pages/index.tsx or a dedicated section component
import React from "react";
import JobCard from "@/components/JobCard";
import { jobData } from "@/components/Sample-job-data"; // adjust path as needed
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UserNavbar from "@/components/nav/UserNavbar";

export default function JobSection() {
  return (
    <>
   {/* banner */}
   <UserNavbar/>
    <div className="banner-area three">
  <div className="banner-shape-three">
    <img src="assets/img/home-three/banner-main.png" alt="Shape" />
  </div>
  <div className="container-fluid">
    <div className="banner-content two three">
      <div className="d-table">
        <div className="d-table-cell">
          <p>Helping you to find any type of job</p>
          <h1>
            We’ll Help You To Find Your <span>Desire Job</span>
          </h1>
          <div className="banner-form-area">
            <form>
              <div className="row">
                <div className="col-lg-4">
                  <div className="form-group">
                    <label>
                      <i className="bx bx-search" />
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search Your Job"
                    />
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="form-group">
                    <select>
                      <option>All Categories</option>
                      <option>Another option</option>
                      <option>A option</option>
                      <option>Potato</option>
                    </select>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="form-group two">
                    <label>
                      <i className="bx bx-location-plus" />
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Location"
                    />
                  </div>
                </div>
              </div>
              <button type="submit" className="btn">
                Search Job
                <i className="bx bx-search" />
              </button>
            </form>
          </div>
          <div className="banner-key">
            <ul>
              <li>
                <span>Trending Keywords:</span>
              </li>
              <li>
                <a href="#">Account Manager,</a>
              </li>
              <li>
                <a href="#">Administrative,</a>
              </li>
              <li>
                <a href="#">Android,</a>
              </li>
              <li>
                <a href="#">Angular,</a>
              </li>
              <li>
                <a href="#">appASP.NET</a>
              </li>
            </ul>
          </div>
          <div className="register-area">
            <div className="container">
              <div className="row">
                <div className="col-sm-4 col-lg-4">
                  <div className="register-item">
                    <h3>
                      <span className="odometer" data-count="6,789,990">
                        00
                      </span>
                    </h3>
                    <p>Registered Users</p>
                  </div>
                </div>
                <div className="col-sm-4 col-lg-4">
                  <div className="register-item">
                    <h3>
                      <span className="odometer" data-count="8,098,234">
                        00
                      </span>
                    </h3>
                    <p>Global Employers</p>
                  </div>
                </div>
                <div className="col-sm-4 col-lg-4">
                  <div className="register-item">
                    <h3>
                      <span className="odometer" data-count="3,678,890">
                        10
                      </span>
                    </h3>
                    <p>Available Jobs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  
</div>

   {/* baner ends */}
    <section className="job-area pb-100 mt-5 pt-100">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5">
            <div className="section-title">
              <span className="sub-title">Desire Jobs</span>
              <h2>Job You Will Love</h2>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="sorting-menu">
              <ul>
                <li className="filter" data-filter="all">All</li>
                <li className="filter" data-filter=".m">Internship</li>
                <li className="filter" data-filter=".n">Full Time</li>
                <li className="filter" data-filter=".o">Part Time</li>
                <li className="filter" data-filter=".p">Remote</li>
                <li className="filter" data-filter=".u">Freelancer</li>
              </ul>
            </div>
          </div>
        </div>

        <div id="container" className="row">
          {jobData.map((job) => (
            <JobCard key={job.id} {...job} />
          ))}
        </div>

        <div className="job-browse">
          <p>
            A tons of top tech jobs are waiting for you.{" "}
            <a href="jobs.html">Browse all jobs</a>
          </p>
        </div>
      </div>
    </section>

    <Footer/>

    </>
  );
}

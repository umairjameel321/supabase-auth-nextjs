"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";
import Image from "next/image";


export default function CandidateForm() {
  const [user, setUser] = useState<User | null>(null);
   const [name, setName] = useState("");
//   const [form, setForm] = useState({
//     name: "",
//     address: "",
//     skills: "",
//     previous_job: "",
//     current_salary: "",
//     expected_salary: "",
//     profile_pic: null as File | null,
//     pan_card: null as File | null,
//     aadhar_card: null as File | null,
//   });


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
           setName(data.name || "");
        //   setForm((prev) => ({
        //     ...prev,
        //     name: data.name || "",
        //     address: data.address || "",
        //     skills: data.skills || "",
        //     previous_job: data.previous_job || "",
        //     current_salary: data.current_salary?.toString() || "",
        //     expected_salary: data.expected_salary?.toString() || "",
        //   }));
        }
      }
    };

    fetchData();
  }, []);

  

  


 

  return (
    <>
  <div className="page-title-area two three">
    <div className="d-table">
      <div className="d-table-cell">
        <div className="container">
          <div className="row align-items-end">
            <div className="col-lg-8">
              <div className="left two">
                <img src="/profile.jpg" alt="Details" width="210" height="210"  />
    
                <h2>{name}</h2>
                <ul>
                  <li>
                    <i className="bx bx-box" />
                    UX/UI Designer
                  </li>
                  <li>
                    <i className="bx bx-phone-call" />
                    {/* <a href={+567908234875}>+567 908 234 875</a> */}
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="right">
                <ul>
                  <li>
                    <a href="#">
                      <i className="bx bx-heart" />
                      Save
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="bx bx-share-alt" />
                      Share
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="bx bxs-report" />
                      Report
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End Page Title */}
  {/* Candidate Details */}
  <div className="person-details-area ptb-100">
    <div className="container">
      <div className="row">
        <div className="col-lg-8">
          <div className="details-item">
            <div className="profile">
              <h3>My Profile</h3>
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book.
              </p>
              <p>
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
                The point of using Lorem Ipsum is that it has a more-or-less
                normal distribution of letters, as opposed to using 'Content
                here, content here', making it look like readable English. Many
                desktop publishing packages and web page editors now use Lorem
                Ipsum as their default model text, and a search.
              </p>
            </div>
            <div className="work bottom-item">
              <h3>Work Experience</h3>
              <ul>
                <li>
                  
                  Path Technologies, Washington, DC, USA
                </li>
                <li>
                  <span>04/2011 - 01/2012</span>
                </li>
              </ul>
              <h4>Senior Software Engineer</h4>
              <p>
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration in some form, by
                injected humour, or randomised words which don't look even
                slightly believable. If you are going to use a passage of Lorem
                Ipsum, you need to be sure there isn't anything embarrassing
                hidden in the middle of text.
              </p>
            </div>
            <div className="work bottom-item">
              <ul>
                <li>
                  
                  University Of Maryland
                </li>
                <li>
                  <span>03/2014 - 03/2016</span>
                </li>
              </ul>
              <h4>Professor</h4>
              <p>
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration in some form, by
                injected humour, or randomised words which don't look even
                slightly believable. If you are going to use a passage of Lorem
                Ipsum, you need to be sure there isn't anything embarrassing
                hidden in the middle of text.
              </p>
            </div>
            <div className="work bottom-item bottom-item-last">
              <ul>
                <li>
                  
                  3s Software Bangladesh
                </li>
                <li>
                  <span>02/2015 - 02/2018</span>
                </li>
              </ul>
              <h4>John Hopkins, Bangladesh</h4>
              <p>
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration in some form, by
                injected humour, or randomised words which don't look even
                slightly believable. If you are going to use a passage of Lorem
                Ipsum, you need to be sure there isn't anything embarrassing
                hidden in the middle of text.
              </p>
            </div>
            <div className="work bottom-item">
              <h3>Education</h3>
              <ul>
                <li>
                  
                  Path Technologies, Washington, DC, USA
                </li>
              </ul>
              <h4>MBA (2018-2019)</h4>
              <p>
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration in some form, by
                injected humour, or randomised words which don't look even
                slightly believable. If you are going to use a passage of Lorem
                Ipsum, you need to be sure there isn't anything embarrassing
                hidden in the middle of text.
              </p>
            </div>
            <div className="work bottom-item">
              <ul>
                <li>
                  
                  School of Design at University of Michigan
                </li>
              </ul>
              <h4>BBA (2010-2014)</h4>
              <p>
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration in some form, by
                injected humour, or randomised words which don't look even
                slightly believable. If you are going to use a passage of Lorem
                Ipsum, you need to be sure there isn't anything embarrassing
                hidden in the middle of text.
              </p>
            </div>
            <div className="work bottom-item bottom-item-last">
              <ul>
                <li>
                  
                  Design at Institute of Technology &amp; Marketing
                </li>
              </ul>
              <h4>Section UX &amp; UI design (2014 - 2018)</h4>
              <p>
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration in some form, by
                injected humour, or randomised words which don't look even
                slightly believable. If you are going to use a passage of Lorem
                Ipsum, you need to be sure there isn't anything embarrassing
                hidden in the middle of text.
              </p>
            </div>
            {/* <div className="skills">
              <h3>Skills</h3>
              <div className="skill-wrap">
                <div className="skill">
                  <h3>HTML/CSS</h3>
                  <div className="skill-bar skill1 animate__slideInLeft animate__animated">
                    <span className="skill-count1">56%</span>
                  </div>
                </div>
                <div className="skill">
                  <h3>WORDPRESS</h3>
                  <div className="skill-bar skill2 animate__slideInLeft animate__animated">
                    <span className="skill-count2">80%</span>
                  </div>
                </div>
                <div className="skill">
                  <h3>PHOTOSHOP</h3>
                  <div className="skill-bar skill3 animate__slideInLeft animate__animated">
                    <span className="skill-count3">90%</span>
                  </div>
                </div>
                <div className="skill">
                  <h3>PHP</h3>
                  <div className="skill-bar skill4 animate__slideInLeft animate__animated">
                    <span className="skill-count4">70%</span>
                  </div>
                </div>
                <div className="skill">
                  <h3>TEAM MANAGEMENT</h3>
                  <div className="skill-bar skill5 animate__slideInLeft animate__animated">
                    <span className="skill-count5">80%</span>
                  </div>
                </div>
                <div className="skill">
                  <h3>SERVICE OF QUALITY</h3>
                  <div className="skill-bar skill6 animate__slideInLeft animate__animated">
                    <span className="skill-count6">90%</span>
                  </div>
                </div>
              </div>
            </div> */}
            {/* <div className="portfolio">
              <h3>Portfolio</h3>
              <div className="row">
                <div className="col-lg-4">
                  <div className="img">
                    <img src="assets/img/portfolio1.jpg" alt="Portfolio" />
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="img">
                    <img src="assets/img/portfolio2.jpg" alt="Portfolio" />
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="img">
                    <img src="assets/img/portfolio3.jpg" alt="Portfolio" />
                  </div>
                </div>
              </div>
            </div> */}
            {/* <div className="client">
              <img
                src="assets/img/candidate-details-client1.png"
                alt="Candidate Details"
              />
              <h3>Devit Killer</h3>
              <span>January 12, 2024</span>
              <p>
                Software hack from an initial feasibility study, continuing
                through l implna business you have to be But we know there's a
                better
              </p>
              <ul>
                <li>
                  <span>05</span>
                </li>
                <li>
                  <i className="bx bxs-star checked" />
                </li>
                <li>
                  <i className="bx bxs-star checked" />
                </li>
                <li>
                  <i className="bx bxs-star checked" />
                </li>
                <li>
                  <i className="bx bxs-star checked" />
                </li>
                <li>
                  <i className="bx bxs-star checked" />
                </li>
              </ul>
            </div>
            <div className="review">
              <h3>Add Review</h3>
              <span>Your rating for this listing</span>
              <ul>
                <li>
                  <i className="bx bxs-star checked" />
                </li>
                <li>
                  <i className="bx bxs-star checked" />
                </li>
                <li>
                  <i className="bx bxs-star checked" />
                </li>
                <li>
                  <i className="bx bxs-star checked" />
                </li>
                <li>
                  <i className="bx bxs-star checked" />
                </li>
              </ul>
              <form>
                <div className="form-group form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="exampleCheck59"
                  />
                  <label className="form-check-label" htmlFor="exampleCheck59">
                    Save my name, email, and website in this browser for the
                    next time I comment.
                  </label>
                </div>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="form-group">
                      <i className="bx bx-user" />
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Name*"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="form-group">
                      <i className="bx bx-mail-send" />
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Email*"
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="form-group">
                      <i className="bx bx-mail-send" />
                      <textarea
                        id="your-message"
                        rows={10}
                        className="form-control"
                        placeholder="Write message"
                        defaultValue={""}
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <button type="submit" className="btn">
                      Submit A Review
                    </button>
                  </div>
                </div>
              </form>
            </div> */}
          </div>
        </div>
        <div className="col-lg-4">
          <div className="widget-area">
            <div className="information widget-item">
              <h3>Job Overview</h3>
              <ul>
                <li>
                  {/* <img src="assets/img/job-details-icon.png" alt="Details" /> */}
                  <h4>Salary:</h4>
                  <span>$1,500 - $2,000</span>
                </li>
                <li>
                  {/* <img src="assets/img/job-details-icon.png" alt="Details" /> */}
                  <h4>Experience:</h4>
                  <span>5 years</span>
                </li>
                <li>
                  {/* <img src="assets/img/job-details-icon.png" alt="Details" /> */}
                  <h4>Age:</h4>
                  <span>30-35</span>
                </li>
                <li>
                  {/* <img src="assets/img/job-details-icon.png" alt="Details" /> */}
                  <h4>Gender:</h4>
                  <span>Both</span>
                </li>
                <li>
                  {/* <img src="assets/img/job-details-icon.png" alt="Details" /> */}
                  <h4>Languages:</h4>
                  <span>English, Hindi, Marathi</span>
                </li>
                <li>
                  {/* <img src="assets/img/job-details-icon.png" alt="Details" /> */}
                  <h4>Qualification:</h4>
                  <span>Certificate, Associate Degree</span>
                </li>
              </ul>
            </div>
            <div className="download widget-item">
              <a href="#">Download CV</a>
              <a className="right" href="contact.html">
                Contact Me
              </a>
            </div>
            {/* <div className="owner">
              <div className="top">
                <img src="assets/img/home-one/job4.png" alt="Owner" />
                <h3>Owner Info</h3>
                <i className="flaticon-send" />
                <span>Los Angeles, CA, USA</span>
              </div>
              <div className="information widget-item">
                <ul>
                  <li>
                    <img src="assets/img/job-details-icon.png" alt="Details" />
                    <h4>Phone</h4>
                    <a href="tel:+34561232349987">+3456 123 234 9987</a>
                  </li>
                  <li>
                    <img src="assets/img/job-details-icon.png" alt="Details" />
                    <h4>Email</h4>
                    <a href="/cdn-cgi/l/email-protection#82eae7eeeeedc2e8e7e1f6edace1edef">
                      <span
                        className="__cf_email__"
                        data-cfemail="7d15181111123d17181e0912531e1210"
                      >
                        [email&nbsp;protected]
                      </span>
                    </a>
                  </li>
                  <li>
                    <img src="assets/img/job-details-icon.png" alt="Details" />
                    <h4>Location</h4>
                    <a href="#" target="_blank">
                      www.jectothemes.com
                    </a>
                  </li>
                </ul>
              </div>
            </div> */}
            {/* <div className="similar-candidates">
              <h4>Similar Candidates</h4>
            </div> */}
            <div className="candidate-item">
              <div className="left">
                <h3>
                  <a href="candidate-details.html">Arielle Terry</a>
                </h3>
                <span>Web Developer</span>
                <p>
                  I’m IRanin dolor sit amet conscu adiing elitsed eusmod tempor
                </p>
                <ul>
                  <li>Php</li>
                  <li>jQuery</li>
                  <li>WordPress</li>
                  <li>CSS3</li>
                  <li>HTML5</li>
                </ul>
                <div className="cmn-link">
                  <a href="single-resume.html">
                    <i className="flaticon-right-arrow one" />
                    View Resume
                    <i className="flaticon-right-arrow two" />
                  </a>
                </div>
              </div>
            </div>
            <div className="candidate-item">
              <div className="left">
                <h3>
                  <a href="candidate-details.html">Alexander Max</a>
                </h3>
                <span>Senior UX/UI Designer</span>
                <p>
                  I’m Max dolor sit amet conscu adiing elitsed eusmod tempor
                </p>
                <ul>
                  <li>CSS</li>
                  <li>Creative</li>
                  <li>Photoshop</li>
                  <li>Illustrator</li>
                  <li>HTML5</li>
                </ul>
                <div className="cmn-link">
                  <a href="single-resume.html">
                    <i className="flaticon-right-arrow one" />
                    View Resume
                    <i className="flaticon-right-arrow two" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</>

  );
}

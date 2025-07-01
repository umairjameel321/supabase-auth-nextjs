// components/JobCard.tsx
import React from "react";

interface JobCardProps {
  image: string;
  title: string;
  company: string;
  salary: string;
  time: string;
  location: string;
  type: string;
  degree: string;
  filterClass: string;
}

const JobCard: React.FC<JobCardProps> = ({
  image,
  title,
  company,
  salary,
  time,
  location,
  type,
  degree,
  filterClass,
}) => (
  <div className={`col-sm-6 col-lg-12 mix ${filterClass}`}>
    <div className="job-item">
      <a href="job-details.html">
        <div className="feature-top-right">
          <span>Featured</span>
        </div>
        <div className="row align-items-center">
          <div className="col-lg-8">
            <div className="job-left">
              <img src={image} alt={title} />
              <h3>{title}</h3>
              <p>{company}</p>
              <ul>
                <li>{salary} /</li>
                <li>month /</li>
                <li>
                  <i className="flaticon-appointment" /> {time}
                </li>
                <li>
                  <i className="bx bx-location-plus" /> {location}
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="job-right">
              <ul>
                <li>
                  <i className="flaticon-customer" /> {type}
                </li>
                <li>
                  <i className="flaticon-mortarboard" /> {degree}
                </li>
                <li>
                  <span>Add to bookmarks</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </a>
    </div>
  </div>
);

export default JobCard;

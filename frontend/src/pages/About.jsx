import React from "react";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-6">
          About Our Job Portal
        </h1>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Our Job Portal is a modern platform built with React to connect job
          seekers and recruiters. It simplifies the hiring process and helps
          students and professionals find the right opportunities quickly and
          easily.
        </p>

        {/* Mission + Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h2 className="text-2xl font-semibold text-blue-500 mb-3">
              🎯 Our Mission
            </h2>
            <p className="text-gray-600">
              To help students and freshers find the best job opportunities and
              make recruitment simple, fast, and transparent for everyone.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h2 className="text-2xl font-semibold text-blue-500 mb-3">
              🚀 Our Vision
            </h2>
            <p className="text-gray-600">
              To build a smart and user-friendly job platform where companies
              can hire the right talent and candidates can achieve their career
              goals.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">
            Key Features
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              "User Authentication (Login/Register)",
              "Post and Manage Jobs",
              "Search and Filter Jobs",
              "Apply to Jobs Easily",
              "Recruiter Dashboard",
              "Responsive Design",
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition text-center"
              >
                <p className="text-gray-700 font-medium">{feature}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">
            Technologies Used
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "React.js",
              "Node.js",
              "Express.js",
              "MongoDB",
              "JWT Auth",
              "Tailwind CSS",
            ].map((tech, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Developer Section */}
        <div className="bg-white rounded-2xl shadow-md p-8 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-blue-600 mb-4">
            👨‍💻 About the Developer
          </h2>
          <p className="text-gray-600 mb-4">
            I am a passionate ECE student aiming to become a
            software developer. This project was built to gain hands-on
            experience in full-stack development and to showcase my skills in
            React, APIs, authentication, and database management.
          </p>

          <div className="flex justify-center gap-4 mt-4">
            <a
              href="https://github.com/surajit-02"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
              
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/surajit-dey-2a3b342a2"
              target="_blank"
              rel="noopener noreferrer"

              className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition"
            >
              LinkedIn
            </a>
            <a
              href="mailto:sdey36534@gmail.com"
               target="_blank"
               rel="noopener noreferrer"
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
            >
              Email
            </a>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 mt-12">
          © {new Date().getFullYear()} Job Portal. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default About;
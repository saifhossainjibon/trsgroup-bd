"use client";

import { useState, useEffect } from "react";
import {
  FileText,
  Briefcase,
  Plus,
  Edit,
  Trash2,
  User,
  Image as ImageIcon,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "../../contexts/AuthContext";
import PrivateRoute from "../../components/PrivateRoute";
import { Shield, Settings } from "lucide-react";
import TwoFASetup from "../../components/TwoFASetup";

interface Blog {
  _id: string;
  type: string;
  date: string;
  image: string;
  description: string;
}
interface AdminUser {
  username?: string;
  email?: string;
  twoFactorEnabled?: boolean;
  // Add other properties you use from the user object
}
interface Job {
  _id: string;
  title: string;
  description: string;
  location: string;
  salary: string;
  experience: string;
  requirements: string[];
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"blogs" | "jobs">("blogs");
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [show2FASetup, setShow2FASetup] = useState(false);
  // All hooks must be at the top level - no conditionals before this
  const { user, logout, loading: authLoading } = useAuth();

  const fetchBlogs = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/blogs");
      const data = await response.json();
      if (data.success) {
        setBlogs(data.data);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  const fetchJobs = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/jobs");
      const data = await response.json();
      if (data.success) {
        setJobs(data.data);
      }
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setDataLoading(true);
      await Promise.all([fetchBlogs(), fetchJobs()]);
      setDataLoading(false);
    };
    loadData();
  }, []);

  const handleDeleteBlog = async (id: string) => {
    if (confirm("Are you sure you want to delete this blog?")) {
      try {
        const response = await fetch(`http://localhost:5001/api/blogs/${id}`, {
          method: "DELETE",
        });
        const data = await response.json();
        if (data.success) {
          setBlogs(blogs.filter((blog) => blog._id !== id));
        }
      } catch (error) {
        console.error("Error deleting blog:", error);
      }
    }
  };

  const handleDeleteJob = async (id: string) => {
    if (confirm("Are you sure you want to delete this job?")) {
      try {
        const response = await fetch(`http://localhost:5001/api/jobs/${id}`, {
          method: "DELETE",
        });
        const data = await response.json();
        if (data.success) {
          setJobs(jobs.filter((job) => job._id !== id));
        }
      } catch (error) {
        console.error("Error deleting job:", error);
      }
    }
  };

  // Show loading while auth is initializing - moved AFTER all hooks
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (dataLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <PrivateRoute>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-2xl font-bold text-gray-900">
                TRS Group - Admin Dashboard
              </h1>
              {/* // In your header section, add the 2FA button: */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-gray-600">
                  <User className="w-4 h-4 mr-2" />
                 <span className="text-sm">{(user as AdminUser | null)?.username}</span>
                </div>

                {/* 2FA Setup Button */}
                <button
                  onClick={() => setShow2FASetup(true)}
                  className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  <span className="text-sm">2FA Setup</span>
                </button>
                <Link
                  href="/admin-dashboard/settings"
                  className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  <span className="text-sm">Settings</span>
                </Link>
                {/* Your existing buttons */}
                <Link
                  href="/admin-dashboard/blogs"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Manage Blogs
                </Link>

                <Link
                  href="/admin-dashboard/jobs"
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Manage Jobs
                </Link>

                <button
                  onClick={logout}
                  className="flex items-center text-gray-600 hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  <span className="text-sm">Logout</span>
                </button>
              </div>

              {/* Add the 2FA Modal */}
              {show2FASetup && (
                <div className="fixed inset-0 bg-white bg-opacity-50 flex items-center justify-center z-50 p-4">
                  <TwoFASetup
                    onComplete={() => setShow2FASetup(false)}
                    onCancel={() => setShow2FASetup(false)}
                  />
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Navigation */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab("blogs")}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                  activeTab === "blogs"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <FileText className="w-5 h-5 mr-2" />
                Blogs ({blogs.length})
              </button>
              <button
                onClick={() => setActiveTab("jobs")}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                  activeTab === "jobs"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <Briefcase className="w-5 h-5 mr-2" />
                Job Posts ({jobs.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === "blogs" ? (
            <BlogsSection blogs={blogs} onDeleteBlog={handleDeleteBlog} />
          ) : (
            <JobsSection jobs={jobs} onDeleteJob={handleDeleteJob} />
          )}
        </main>
      </div>
    </PrivateRoute>
  );
}

// Blogs Section Component
function BlogsSection({
  blogs,
  onDeleteBlog,
}: {
  blogs: Blog[];
  onDeleteBlog: (id: string) => void;
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Recent Blogs</h2>
        <Link
          href="/admin-dashboard/blogs"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Manage All Blogs
        </Link>
      </div>

      {blogs.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No blogs yet
          </h3>
          <p className="text-gray-500 mb-4">
            Get started by creating your first blog post.
          </p>
          <Link
            href="/admin-dashboard/blogs"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Blog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.slice(0, 6).map((blog) => (
            <div
              key={blog._id}
              className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200"
            >
              {blog.image ? (
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src={`http://localhost:5001${blog.image}`}
                    alt={blog.description}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                  <ImageIcon className="w-12 h-12 text-gray-400" />
                </div>
              )}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                    {blog.type}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(blog.date).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-700 mb-4 line-clamp-2">
                  {blog.description}
                </p>
                <div className="flex justify-end space-x-2">
                  <Link
                    href={`/admin-dashboard/blogs?edit=${blog._id}`}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => onDeleteBlog(blog._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Jobs Section Component
function JobsSection({
  jobs,
  onDeleteJob,
}: {
  jobs: Job[];
  onDeleteJob: (id: string) => void;
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Recent Job Posts</h2>
        <Link
          href="/admin-dashboard/jobs"
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Manage All Jobs
        </Link>
      </div>

      {jobs.length === 0 ? (
        <div className="text-center py-12">
          <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No jobs yet
          </h3>
          <p className="text-gray-500 mb-4">
            Get started by creating your first job post.
          </p>
          <Link
            href="/admin-dashboard/jobs"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors inline-flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Job
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {jobs.slice(0, 4).map((job) => (
            <div
              key={job._id}
              className="bg-white rounded-lg shadow-md border border-gray-200 p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-900">
                  {job.title}
                </h3>
                <div className="flex space-x-2">
                  <Link
                    href={`/admin-dashboard/jobs?edit=${job._id}`}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => onDeleteJob(job._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-gray-600">{job.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Briefcase className="w-4 h-4 mr-2" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="font-medium mr-2">Salary:</span>
                    <span>{job.salary}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="font-medium mr-2">Experience:</span>
                    <span>{job.experience}</span>
                  </div>
                </div>

                <div>
                  <span className="font-medium text-gray-700 block mb-2">
                    Key Requirements:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.slice(0, 4).map((req, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {req}
                      </span>
                    ))}
                    {job.requirements.length > 4 && (
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        +{job.requirements.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// app/careers/jobs/search/page.tsx
"use client";

import { Building2, MapPin, DollarSign, Calendar, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

// Define Job interface
interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  category: string;
  posted: string;
}

// Mock job data
const mockJobs: Job[] = [
  { id: 1, title: "Frontend Developer", company: "Tech Corp", location: "Remote", salary: "$80k - $120k", category: "IT & Telecommunication", posted: "2 days ago" },
  { id: 2, title: "Senior Accountant", company: "Finance Inc", location: "New York", salary: "$70k - $90k", category: "Accounting/Finance", posted: "1 week ago" },
  { id: 3, title: "Marketing Manager", company: "Market Pro", location: "Chicago", salary: "$90k - $130k", category: "Marketing/Sales", posted: "3 days ago" },
  { id: 4, title: "Data Scientist", company: "Data Solutions", location: "San Francisco", salary: "$100k - $150k", category: "IT & Telecommunication", posted: "5 days ago" },
  { id: 5, title: "Financial Analyst", company: "Money Matters", location: "Chicago", salary: "$65k - $85k", category: "Accounting/Finance", posted: "2 days ago" },
  { id: 6, title: "Network Engineer", company: "Connect Pro", location: "Austin", salary: "$75k - $110k", category: "IT & Telecommunication", posted: "3 days ago" },
];

// Client component with search functionality
function SearchResultsContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (query.trim()) {
        const filtered = mockJobs.filter(job =>
          job.title.toLowerCase().includes(query.toLowerCase()) ||
          job.company.toLowerCase().includes(query.toLowerCase()) ||
          job.category.toLowerCase().includes(query.toLowerCase()) ||
          job.location.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredJobs(filtered);
      } else {
        setFilteredJobs([]);
      }
      setIsLoading(false);
    }, 300);
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-sky-100 via-blue-100 to-pink-100 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <Search className="h-6 w-6 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">
              {query ? (
                <>
                  Search Results for: <span className="text-blue-600">&quot;{query}&quot;</span>
                </>
              ) : (
                "Search Jobs"
              )}
            </h1>
          </div>
          <p className="text-gray-600">
            {isLoading ? "Searching..." : `Found ${filteredJobs.length} ${filteredJobs.length === 1 ? 'job' : 'jobs'}`}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Searching jobs...</p>
          </div>
        ) : filteredJobs.length > 0 ? (
          <div className="grid gap-6">
            {filteredJobs.map((job) => (
              <div key={job.id} className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 mt-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Building2 className="h-4 w-4" />
                        <span>{job.company}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-600">
                        <DollarSign className="h-4 w-4" />
                        <span>{job.salary}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="h-4 w-4" />
                        <span>{job.posted}</span>
                      </div>
                    </div>
                    <div className="mt-3">
                      <span className="inline-block px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full">
                        {job.category}
                      </span>
                    </div>
                  </div>
                  <button className="mt-4 md:mt-0 px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : query ? (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs found</h3>
            <p className="text-gray-600">Try different keywords or browse categories</p>
          </div>
        ) : (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Enter a search term</h3>
            <p className="text-gray-600">Use the search bar to find jobs by keyword, company, or location</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Main page component
export default function SearchPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <SearchResultsContent />
    </Suspense>
  );
}

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-sky-100 via-blue-100 to-pink-100 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="text-3xl font-bold text-gray-900">Search Results</h1>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading search results...</p>
      </div>
    </div>
  );
}
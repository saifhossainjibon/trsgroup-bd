import { Building2, MapPin, Calendar, Briefcase } from "lucide-react";

// Define Job interface
interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  posted: string;
  category?: string;
}

// Type for jobs by category
type JobsByCategory = Record<string, Job[]>;

const mockJobsByCategory: JobsByCategory = {
  "Accounting/Finance": [
    { 
      id: 1, 
      title: "Senior Accountant", 
      company: "TRS GROUP", 
      location: "DHAKA", 
      salary: "$70k - $90k", 
      posted: "1 week ago" 
    },
    { 
      id: 2, 
      title: "Junior Accountant", 
      company: "TRS GROUP", 
      location: "DHAKA", 
      salary: "$70k - $90k", 
      posted: "1 week ago" 
    },
    { 
      id: 3, 
      title: "Financial Analyst", 
      company: "TRS GROUP", 
      location: "DHAKA", 
      salary: "$65k - $85k", 
      posted: "2 days ago" 
    },
  ],
  "IT & Telecommunication": [
    { 
      id: 4, 
      title: "Frontend Developer", 
      company: "TRS GROUP", 
      location: "DHAKA", 
      salary: "$80k - $120k", 
      posted: "2 days ago" 
    },
    { 
      id: 5, 
      title: "Data Scientist", 
      company: "TRS GROUP", 
      location: "DHAKA", 
      salary: "$100k - $150k", 
      posted: "5 days ago" 
    },
    { 
      id: 6, 
      title: "Network Engineer", 
      company: "TRS GROUP", 
      location: "DHAKA", 
      salary: "$75k - $110k", 
      posted: "3 days ago" 
    },
  ],
  "Marketing/Sales": [
    { 
      id: 7, 
      title: "Marketing Manager", 
      company: "TRS GROUP", 
      location: "DHAKA", 
      salary: "$90k - $130k", 
      posted: "3 days ago" 
    },
  ],
  // Add empty arrays for other categories
  "Supply Chain/Procurement": [],
  "Education/Training": [],
  "Engineer/Architects": [],
  "Garments/Textile": [],
  "HR/Org. Development": [],
  "Gen Mgt/Admin": [],
  "Healthcare/Medical": [],
  "Data Entry/Computer Operator": [],
  "Mechanic/Technician": [],
  "Delivery Man": [],
  "Construction worker": [],
  "Imam/Khatib/Muezzin": [],
  "Operation Management": [],
  "Commercial": [],
  "Customer Service/Call Centre": [],
  "Electronics Technician": [],
  "Driver": [],
  "Chef/Cook": [],
  "Peon": [],
  "Sales Representative (SR)": [],
  "Housekeeper": [],
  "Sewing machine operator": [],
  "Interpreter": [],
  "Agro (Plant/Animal/Fisheries)": [],
  "Consultancy": [],
  "Receptionist/PS": [],
  "Security Guard/Support Service": [],
  "Law/Legal": [],
  "Company Secretary/Regulatory": [],
  "Showroom Assistant/Salesman": [],
  "Cleaner": [],
  "Fire Safety/Firefighter": [],
  "Others": []
};

// Define all categories for static generation
const allCategories = [
  "Accounting/Finance",
  "Supply Chain/Procurement",
  "Education/Training",
  "Engineer/Architects",
  "Garments/Textile",
  "HR/Org. Development",
  "Gen Mgt/Admin",
  "Healthcare/Medical",
  "Data Entry/Computer Operator",
  "Mechanic/Technician",
  "Delivery Man",
  "Construction worker",
  "Imam/Khatib/Muezzin",
  "Operation Management",
  "Commercial",
  "IT & Telecommunication",
  "Marketing/Sales",
  "Customer Service/Call Centre",
  "Electronics Technician",
  "Driver",
  "Chef/Cook",
  "Peon",
  "Sales Representative (SR)",
  "Housekeeper",
  "Sewing machine operator",
  "Interpreter",
  "Agro (Plant/Animal/Fisheries)",
  "Consultancy",
  "Receptionist/PS",
  "Security Guard/Support Service",
  "Law/Legal",
  "Company Secretary/Regulatory",
  "Showroom Assistant/Salesman",
  "Cleaner",
  "Fire Safety/Firefighter",
  "Others"
];

// Generate static params for all categories
export async function generateStaticParams() {
  return allCategories.map((category) => ({
    categoryName: category,
  }));
}

// Metadata function
export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ categoryName: string }> 
}) {
  const { categoryName } = await params;
  const decodedCategoryName = decodeURIComponent(categoryName);
  
  return {
    title: `Jobs in ${decodedCategoryName} - Career Portal`,
    description: `Browse ${decodedCategoryName} jobs and apply today. Find your dream job in ${decodedCategoryName}.`,
  };
}

export default async function CategoryJobsPage({ 
  params 
}: { 
  params: Promise<{ categoryName: string }> 
}) {
  const { categoryName } = await params;
  const decodedCategoryName = decodeURIComponent(categoryName);
  
  // Type-safe access to jobs
  const jobs: Job[] = mockJobsByCategory[decodedCategoryName] || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-sky-100 via-blue-100 to-pink-100 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="h-6 w-6 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">
              Jobs in: <span className="text-blue-600">{decodedCategoryName}</span>
            </h1>
          </div>
          <p className="text-gray-600">
            {jobs.length} {jobs.length === 1 ? 'job' : 'jobs'} available
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {jobs.length > 0 ? (
          <>
            <div className="mb-6">
              <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium">
                {decodedCategoryName}
              </div>
            </div>
            <div className="grid gap-6">
              {jobs.map((job) => (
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
                        {/* <div className="flex items-center gap-2 text-green-600">
                          <DollarSign className="h-4 w-4" />
                          <span>{job.salary}</span>
                        </div> */}
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="h-4 w-4" />
                          <span>{job.posted}</span>
                        </div>
                      </div>
                    </div>
                    <button className="mt-4 md:mt-0 px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <Briefcase className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs in this category</h3>
            <p className="text-gray-600">Check back soon or explore other categories</p>
            <div className="mt-6">
              <a 
                href="/careers" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
              >
                Browse All Categories
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
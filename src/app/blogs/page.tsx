"use client";
import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calendar,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  // Sparkles,
} from "lucide-react";
import Image from "next/image";

interface Blog {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  category: string;
  content: string;
}

const BlogPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 9;

  const { totalPages, currentBlogs } = useMemo(() => {
    const allBlogs: Blog[] = [
      {
        id: 1,
        slug: "benapole-port-revenue-shortfall",
        title:
          "Benapole Port Faces Tk300 Crore Revenue Shortfall Amid Decline in Indian Imports",
        excerpt:
          "Bangladesh's largest land port, Benapole, has reported a Tk300 crore revenue shortfall in the first quarter as imports from India declined and customs clearance slowed down.",
        author: "Ahmed Hassan",
        date: "2025-11-09",
        image: "/Assets/blogsimage/1.jpg",
        category: "Trade & Economy",
        content: ``,
      },
      {
        id: 2,
        slug: "chattogram-customs-strike",
        title:
          "Chattogram Customs Strike Causes Major Port Disruption and Container Backlog",
        excerpt:
          "A five-day work stoppage by customs officials has created a severe container backlog at Chattogram Port, slashing processing capacity and raising costs for traders.",
        author: "Ahmed Hassan",
        date: "2025-11-09",
        image: "/Assets/blogsimage/2.jpg",
        category: "Ports & Shipping",
        content: ``,
      },
      {
        id: 3,
        slug: "chattogram-port-eid-operations",
        title:
          "Chattogram Port to Remain Operational During Eid-ul-Fitr Holidays to Keep Supply Chain Uninterrupted",
        excerpt:
          "The Chattogram Port and Customs House will continue operations during the nine-day Eid-ul-Fitr holiday to ensure smooth trade and supply chain continuity.",
        author: "Ahmed Hassan",
        date: "2025-11-09",
        image: "/Assets/blogsimage/3.jpg",
        category: "Ports & Shipping",
        content: ``,
      },
      {
        id: 4,
        slug: "revenue-officials-protest-nbr-dissolution",
        title:
          "Protests by Revenue Officials Paralyse Customs Operations, Threaten Revenue Targets",
        excerpt:
          "Protests over the dissolution of the NBR have slowed customs operations nationwide, with processed bills of entry dropping by half and revenue targets at risk.",
        author: "Ahmed Hassan",
        date: "2025-11-09",
        image: "/Assets/blogsimage/4.jpg",
        category: "Economy & Policy",
        content: ``,
      },
      {
        id: 5,
        slug: "dr-yunus-international-customs-day-2025",
        title:
          "Chief Adviser Dr Muhammad Yunus Urges Bangladesh Customs to Drive Economic Dynamism",
        excerpt:
          "Chief Adviser Dr Muhammad Yunus has called on Bangladesh Customs to enhance trade efficiency and strengthen the nation's economy through innovation and technology.",
        author: "Ahmed Hassan",
        date: "2025-01-25",
        image: "/Assets/blogsimage/5.jpg",
        category: "National News",
        content: ``,
      },
      {
        id: 6,
        slug: "mongla-customs-auction-luxury-cars",
        title: "Mongla Customs Auctions 70 Luxury Cars Abandoned at Port",
        excerpt:
          "Mongla Customs has put 70 luxury vehicles, including Land Cruisers, up for auction after importers failed to clear them within the permitted timeframe.",
        author: "Ahmed Hassan",
        date: "2025-11-09",
        image: "/Assets/blogsimage/6.jpg",
        category: "Trade & Customs",
        content: ``,
      },
    ];

    const total = Math.ceil(allBlogs.length / blogsPerPage);
    const startIndex = (currentPage - 1) * blogsPerPage;
    const blogs = allBlogs.slice(startIndex, startIndex + blogsPerPage);
    return { totalPages: total, currentBlogs: blogs };
  }, [currentPage, blogsPerPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen  -mt-6">
      {/* Hero Section - Always show since we removed the prop */}
      {/* <section className="p-8 relative flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-[url('/Assets/trs-group-blogs-articles.png')] bg-cover bg-right bg-no-repeat"></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-6xl p-6">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-4xl bg-white/10 backdrop-blur-md border border-white/20 mb-8">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-white font-medium underline">
              Home / Blogs & Articles
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-8">
            Latest Blogs
          </h1>
          <p className="text-lg text-white max-w-3xl mx-auto leading-relaxed mb-8">
            Stay updated with the latest trends, insights, and news from the
            logistics and business world.
          </p>
        </div>
      </section> */}

      {/* Featured Blog */}
      {currentBlogs.length > 0 && (
        <section className="py-16 lg:py-20 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 lg:mb-12">
              <h2 className="mb-6 text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text  font-serif  tracking-wide text-transparent leading-tight">
                Featured News
              </h2>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-0 border border-gray-100">
              <div className="relative h-64 sm:h-72 lg:h-96 overflow-hidden">
                <Image
                  src={currentBlogs[0].image}
                  alt={currentBlogs[0].title}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  priority
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/95 backdrop-blur-sm text-slate-700 px-3 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                    {currentBlogs[0].category}
                  </span>
                </div>
              </div>

              <div className="p-6 lg:p-8 xl:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-slate-500 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{formatDate(currentBlogs[0].date)}</span>
                  </div>
                </div>

                <h3 className="text-xl lg:text-2xl xl:text-3xl font-bold text-slate-900 mb-4 leading-tight">
                  {currentBlogs[0].title}
                </h3>

                <p className="text-slate-600 leading-relaxed mb-6 text-sm lg:text-base">
                  {currentBlogs[0].excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <Link
                    href={`/blogs/${currentBlogs[0].slug}`}
                    className="inline-flex"
                  >
                    <button className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-2.5 lg:py-3 px-5 lg:px-6 rounded-lg font-semibold flex items-center gap-2 transition-all duration-300 hover:bg-slate-800 hover:scale-105 hover:shadow-lg text-sm lg:text-base">
                      Read More
                      <ArrowRight size={16} />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-16 lg:py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="mb-6 text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text  font-serif  tracking-wide text-transparent leading-tight">
              All News
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12 lg:mb-16">
            {currentBlogs.slice(1).map((blog) => (
              <article
                key={blog.id}
                className="shadow-xl group bg-white rounded-2xl border border-slate-200 hover:border-slate-300 transition-all duration-500 hover:shadow-xl overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-white/95 backdrop-blur-sm text-slate-700 px-2.5 py-1 rounded-full text-xs font-semibold shadow-lg">
                      {blog.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 lg:p-6">
                  <div className="flex items-center gap-2 text-slate-500 text-xs mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      <span>{formatDate(blog.date)}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-3 leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                    {blog.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed mb-4 text-sm line-clamp-2">
                    {blog.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <Link href={`/blogs/${blog.slug}`} className="inline-flex">
                      <button className="text-blue-600 font-semibold bg-transparent border-none cursor-pointer flex items-center gap-1 transition-all duration-300 hover:text-blue-700 hover:gap-2 text-sm">
                        Read More
                        <ArrowRight size={14} />
                      </button>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-3 py-2 rounded-lg border flex items-center gap-1 transition-all duration-300 text-sm ${
                  currentPage === 1
                    ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                    : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50 cursor-pointer"
                }`}
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <div className="flex items-center gap-1 mx-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`w-8 h-8 lg:w-10 lg:h-10 rounded-lg transition-all duration-300 font-medium text-sm ${
                        currentPage === page
                          ? "bg-blue-600 text-white shadow-lg scale-105"
                          : "bg-white text-slate-600 border border-slate-300 hover:bg-slate-50 cursor-pointer"
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-3 py-2 rounded-lg border flex items-center gap-1 transition-all duration-300 text-sm ${
                  currentPage === totalPages
                    ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                    : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50 cursor-pointer"
                }`}
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
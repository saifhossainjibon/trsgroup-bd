import { notFound } from "next/navigation";
import { Calendar, Clock } from "lucide-react";
import Image from "next/image";
// import ShareButton from "@/components/ShareButton";

// Blog data
const blogPosts = 
   [
  {
    id: 1,
    slug: "benapole-port-revenue-shortfall",
    title: "Benapole Port Faces Tk300 Crore Revenue Shortfall Amid Decline in Indian Imports",
    excerpt:
      "Bangladesh's largest land port, Benapole, has reported a Tk300 crore revenue shortfall in the first quarter as imports from India declined and customs clearance slowed down.",
    author: "Ahmed Hassan",
    date: "2025-11-09",
    image: "/Assets/blogsimage/1.jpg",
    category: "Trade & Economy",
    content: `
      <p class="mb-6">Bangladesh's largest land port, <strong>Benapole</strong>, has reported a significant <strong>Tk300 crore revenue deficit</strong> in the first quarter of the current fiscal year, primarily due to reduced imports from India and delays in customs clearance procedures.</p>
      <p class="mb-6">According to data from <strong>Benapole Customs</strong>, the revenue target for the July–September period was <strong>Tk1,850 crore</strong>, but actual collections stood at only <strong>Tk1,550 crore</strong>.</p>
      <p class="mb-6">Officials attributed this shortfall to a <strong>20–25% decline in imports</strong> of consumer goods, electronics, cosmetics, and garments from India. The ongoing <strong>tensions in Bangladesh–India trade relations</strong> since August 2024 have further dampened the country's import-export activities, significantly reducing trade volumes through the port.</p>
      <p class="mb-6">In addition to decreased imports, <strong>delays in product inspection and testing</strong> have slowed down the clearance process, affecting daily revenue collection.</p>
      <p class="mb-6"><strong>Mofizur Rahman Sojan</strong>, former president of the Benapole Customs Clearing and Forwarding (C&F) Agents Association, highlighted infrastructure challenges, scanner shortages, and lengthy customs procedures as major bottlenecks. "Currently, only about half of the imported consignments are cleared each day," he said.</p>
      <p class="mb-6">Although <strong>800–1,000 trucks</strong> arrive at Benapole daily, <strong>traffic congestion, limited storage space, and slow unloading</strong> continue to create backlogs, increasing transportation costs and delaying revenue processing.</p>
      <p class="mb-6"><strong>Benapole Customs Commissioner Khalid Md Abu Hossain</strong> said that several initiatives are being taken to enhance transparency and expedite customs procedures. "We are expanding <strong>digital clearance and online payment systems</strong> to make trade faster and more efficient," he noted.</p>
      <p class="mb-6">The decline in port activity has also affected the <strong>local economy and labour market</strong>. With fewer goods being cleared, labourers have lost work opportunities, and transport operators are suffering financial setbacks.</p>
      <p class="mb-6">Local businessman <strong>Md Maruf Hossain</strong> shared, "We used to complete two to three trips a day, but now even one trip is uncertain due to delays in customs clearance." Similarly, <strong>C&F agent Rubel Hossain</strong> added that the shortage of scanners and parking facilities continues to slow down operations.</p>
      <p class="mb-6">To tackle these issues, Benapole Customs and port authorities have launched new measures from <strong>October</strong>, including the installation of additional scanners, expansion of parking areas, and full implementation of <strong>digital clearance and online payment systems</strong>.</p>
      <p class="mb-6"><strong>Commissioner Khalid Md Abu Hossain</strong> expressed optimism about the upcoming improvements: "Once these initiatives are fully operational, we expect smoother trade operations, faster revenue collection, and fewer challenges for importers and exporters."</p>
    `,
  },
  {
    id: 2,
    slug: "chattogram-customs-strike",
    title: "Chattogram Customs Strike Causes Major Port Disruption and Container Backlog",
    excerpt:
      "A five-day work stoppage by customs officials has created a severe container backlog at Chattogram Port, slashing processing capacity and raising costs for traders.",
    author: "Ahmed Hassan",
    date: "2025-11-09",
    image: "/Assets/blogsimage/2.jpg",
    category: "Ports & Shipping",
    content: `
      <p class="mb-6">A <strong>five-day work stoppage</strong> by officials at the <strong>Chattogram Custom House</strong> has severely disrupted operations at Bangladesh's main seaport, causing a <strong>backlog of over 4,000 containers</strong> and a sharp decline in customs processing activities.</p>
      <p class="mb-6">Normally, around <strong>2,000 bills of entry</strong> are submitted daily at the Custom House. However, due to the ongoing <strong>pen-down strike</strong>, the figure has dropped by nearly half, raising concerns about potential losses in customs revenue and mounting trade delays.</p>
      <p class="mb-6">According to <strong>Chattogram Port data</strong>, 40,078 TEU containers were stored in the yard on <strong>May 12</strong>, which climbed to <strong>44,211 TEUs</strong> by <strong>May 19</strong>—an increase of <strong>4,133 TEUs within a week</strong>.</p>
      <p class="mb-6"><strong>Md Obaidul Hoque Alamgir</strong> of the C&F Agents Association said importers are struggling with extra costs. "Due to the pen-down strike, each file is taking longer to process, increasing storage and warehouse fees," he said.</p>
      <p class="mb-6"><strong>Md Omar Faruk</strong>, Secretary of the Port Authority, added, "The number of undelivered containers has increased, and it will take a few more days for operations to return to normal."</p>
      <p class="mb-6">Despite the slowdown, <strong>Deputy Commissioner Saidul Islam</strong> stated that officers are working extended hours to minimize disruption. "Even with the strike until 3:00 pm, officers are working until 8:00 pm to clear consignments," he noted.</p>
      <p class="mb-6">Businesses report that prolonged delays have led to <strong>rising container storage and warehouse costs</strong>, while perishable goods and industrial materials face risks of spoilage and production delays.</p>
    `,
  },
  {
    id: 3,
    slug: "chattogram-port-eid-operations",
    title: "Chattogram Port to Remain Operational During Eid-ul-Fitr Holidays to Keep Supply Chain Uninterrupted",
    excerpt:
      "The Chattogram Port and Customs House will continue operations during the nine-day Eid-ul-Fitr holiday to ensure smooth trade and supply chain continuity.",
    author: "Ahmed Hassan",
    date: "2025-11-09",
    image: "/Assets/blogsimage/3.jpg",
    category: "Ports & Shipping",
    content: `
      <p class="mb-6">To ensure a <strong>smooth supply chain</strong> and uninterrupted <strong>import-export operations</strong>, the <strong>Chattogram Port</strong> and <strong>Customs House</strong> will remain operational throughout the upcoming <strong>Eid-ul-Fitr holidays</strong>, despite a nine-day national break.</p>
      <p class="mb-6"><strong>Md Omar Faruk</strong>, Secretary of the Port Authority, confirmed that cargo handling, container delivery, and other port operations will continue during the holidays, except for an <strong>eight-hour suspension on Eid day</strong> from 8am to 4pm.</p>
      <p class="mb-6">Officials have been assigned across departments to maintain services, while banks such as <strong>Janata Bank</strong> and <strong>One Bank</strong> will operate within the port area to facilitate payments and clearances.</p>
      <p class="mb-6"><strong>Ruhul Amin Sikder</strong> of BICDA said private container depots will also operate during the holidays, closing only on Eid day. He noted that congestion typically increases before and after Eid due to lower container deliveries.</p>
      <p class="mb-6">The <strong>Chattogram Customs House</strong> will also remain open, with a <strong>duty roster</strong> in place to ensure continuous customs clearance and export facilitation at the <strong>Chittagong EPZ</strong>.</p>
      <p class="mb-6">However, importers may still face difficulties due to a <strong>temporary ban on truck and covered van movement</strong> three days before and after Eid, although export shipments are exempt from this restriction.</p>
    `,
  },
  {
    id: 4,
    slug: "revenue-officials-protest-nbr-dissolution",
    title: "Protests by Revenue Officials Paralyse Customs Operations, Threaten Revenue Targets",
    excerpt:
      "Protests over the dissolution of the NBR have slowed customs operations nationwide, with processed bills of entry dropping by half and revenue targets at risk.",
    author: "Ahmed Hassan",
    date: "2025-11-09",
    image: "/Assets/blogsimage/4.jpg",
    category: "Economy & Policy",
    content: `
      <p class="mb-6"><strong>Ongoing protests</strong> by revenue officials opposing the <strong>dissolution of the National Board of Revenue (NBR)</strong> have severely disrupted customs operations across Bangladesh, sparking fears of a major impact on revenue collection.</p>
      <p class="mb-6">Sources report a <strong>50% drop in processed bills of entry</strong>, while importers struggle with delays in obtaining necessary approvals from the Customs Bond Commissionerate.</p>
      <p class="mb-6">Industry leaders warn that the unrest could disrupt supply chains and cause raw material shortages in key sectors like garments.</p>
      <p class="mb-6">Customs officials began daily <strong>pen-down strikes</strong> last week, now lasting six hours a day. Although essential services continue, most revenue-related activities, hearings, and VAT registrations have nearly stopped.</p>
      <p class="mb-6">At the <strong>Chattogram Port</strong>, over <strong>4,000 containers</strong> remain stuck, with bills of entry halved. Officials say operations may take several days to normalize.</p>
      <p class="mb-6">Deputy Commissioner <strong>Saidul Islam</strong> said officers are extending work hours to minimize losses, but traders report rising storage and warehouse costs as goods remain uncleared.</p>
    `,
  },
  {
    id: 5,
    slug: "dr-yunus-international-customs-day-2025",
    title: "Chief Adviser Dr Muhammad Yunus Urges Bangladesh Customs to Drive Economic Dynamism",
    excerpt:
      "Chief Adviser Dr Muhammad Yunus has called on Bangladesh Customs to enhance trade efficiency and strengthen the nation's economy through innovation and technology.",
    author: "Ahmed Hassan",
    date: "2025-01-25",
    image: "/Assets/blogsimage/5.jpg",
    category: "National News",
    content: `
      <p class="mb-6"><strong>Chief Adviser Prof Dr Muhammad Yunus</strong> has expressed optimism that <strong>Bangladesh Customs</strong> will play a leading role in strengthening the country's economic base and expanding revenue through efficient trade operations.</p>
      <p class="mb-6">In a message marking <strong>International Customs Day 2025</strong>, Dr Yunus said, "In building a changed Bangladesh, I believe Customs will infuse dynamism into the economy by simplifying import and export operations."</p>
      <p class="mb-6">This year's theme, <strong>'Customs Delivering on its Commitment to Efficiency, Security and Prosperity,'</strong> reflects the importance of modern, technology-driven customs management in promoting sustainable trade.</p>
      <p class="mb-6">Dr Yunus highlighted the vital role of Customs in expanding international trade, attracting investment, protecting local industries, and maintaining economic stability.</p>
      <p class="mb-6">He praised Customs officials for their continued efforts in revenue collection, environmental safety, and health compliance, emphasizing that technology can further enhance inspection and clearance efficiency.</p>
      <p class="mb-6">Concluding his message, Dr Yunus wished success for the observance of International Customs Day 2025 and reaffirmed his belief that Bangladesh Customs will continue contributing to national progress.</p>
    `,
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
    content: `
      <p class="mb-6">The <strong>Mongla Customs House</strong> has put <strong>70 high-end vehicles</strong> up for auction after importers failed to clear them within the designated period, leaving the cars abandoned at <strong>Mongla Port</strong>.</p>
      <p class="mb-6">The auction, held on <strong>Monday</strong>, allowed traders to submit bids both online and at <strong>Chattogram, Dhaka, Khulna,</strong> and <strong>Mongla Customs Houses</strong>.</p>
      <p class="mb-6">Officials said around <strong>300 vehicles</strong> exceeded their 30-day storage limit last month and were handed over for auction. Among them, <strong>70 luxury models</strong>—including <strong>Toyota Prado</strong> and <strong>Land Cruiser</strong>—are currently up for sale.</p>
      <p class="mb-6"><strong>Assistant Commissioner Mohammad Rubel Hasan</strong> said tenders will be opened on <strong>29 January</strong>, with sale orders issued to the highest verified bidders.</p>
      <p class="mb-6">In fiscal year 2023–24, <strong>Mongla Customs House</strong> held 14 auctions offering 2,200 vehicles, but only 200 were sold.</p>
      <p class="mb-6">Three <strong>duty-free Land Cruisers</strong> imported by former MPs—<strong>Anupam Shahjahan Joy</strong>, <strong>Muhammad Zakaria</strong>, and <strong>Nasima Zaman Bobby</strong>—were also auctioned in November, though no sale order has yet been issued. All three former lawmakers are reportedly <strong>absconding</strong>.</p>
      <p class="mb-6">Officials said the auctions aim to <strong>recover lost revenue</strong> and <strong>free up space</strong> within port facilities as abandoned vehicles continue to accumulate.</p>
    `,
  },
];

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

// Update the interface to use Promise
interface BlogPostProps {
  params: Promise<{ slug: string }>;
}

// Make the component async and await the params
export default async function BlogPost({ params }: BlogPostProps) {
  const { slug } = await params;
  const blogPost = blogPosts.find((p) => p.slug === slug);

  if (!blogPost) return notFound();

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div className=" bg-white">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Header */}
        <div className="text-center mb-8 lg:mb-12">
          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            {blogPost.category}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            {blogPost.title}
          </h1>
          <div className="flex items-center justify-center gap-4 lg:gap-6 text-slate-600 mb-8 flex-wrap">
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>{formatDate(blogPost.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="rounded-2xl overflow-hidden mb-8 lg:mb-12 relative h-96">
          <Image
            src={blogPost.image}
            alt={blogPost.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div
            className="text-slate-700 leading-relaxed text-base lg:text-lg"
            dangerouslySetInnerHTML={{ __html: blogPost.content }}
          />
        </div>
      </article>
    </div>
  );
}
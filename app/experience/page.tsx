export default function Experience() {
  return (
    <div className="min-h-[calc(100vh-64px)] px-6 py-20 flex justify-center">

      <div className="relative max-w-6xl w-full space-y-24">

        {/* Vertical timeline line */}
        <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 h-full w-[2px] bg-white/10"></div>


        {/* MSI Intern */}
        <section id="msi" className="scroll-mt-28 relative flex flex-col md:flex-row items-start md:items-center"></section>
        <div className="relative flex flex-col md:flex-row items-start md:items-center">

          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-orange-400 rounded-full border-4 border-slate-900"></div>

          <div className="ml-12 md:ml-auto md:w-1/2 md:pl-12">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg w-2xl">

              <div className="flex justify-between mb-1">
                <h1 className="text-2xl font-bold">
                  Incident Response Intern
                </h1>
                <h2 className="text-gray-300 text-sm md:text-base">
                  May 2026 – August 2026
                </h2>
              </div>

              <div className="flex justify-between mb-1">
                <h2 className="font-semibold text-blue-300 text-md">
                  Motorola Solutions
                </h2>
                <h2 className="text-gray-300 text-sm md:text-base">
                  Chicago, IL
                </h2>
              </div>

              <ul className="list-disc pl-6 space-y-2 text-gray-200 text-sm md:text-base">
                <li>Performed active incident response within production infrastructure utilizing enterprise tools</li>
                <li>Led a project to remove unapproved software across an enterprise-wide environment, coordinating cross-functional teams to minimize the living-off-the-land threat vector</li>
                <li>Presented the project to senior leadership, management, and other interns showcasing the process and results</li>
                <li>Investigated and resolved security tickets originating from an <strong>EDR</strong> and SOC escalations</li>
              </ul>

            </div>
          </div>
        </div>


        {/* Red Team Consultant */}
        <section id="redteam" className="scroll-mt-28 relative flex flex-col md:flex-row items-start md:items-center"></section>
        <div className="relative flex flex-col md:flex-row items-start md:items-center">

          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-red-400 rounded-full border-4 border-slate-900"></div>

          <div className="ml-12 md:ml-0 md:w-1/2 md:pr-12">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg w-2xl -ml-35">

              <div className="flex justify-between mb-1">
                <h1 className="text-2xl font-bold">
                  Red Team Consultant
                </h1>
                <h2 className="text-gray-300 text-sm md:text-base">
                  January 2026 – December 2026
                </h2>
              </div>

              <div className="flex justify-between mb-1">
                <h2 className="font-semibold text-purple-300 text-md">
                  LSU Cybersecurity Clinic
                </h2>
                <h2 className="text-gray-300 text-sm md:text-base">
                  Baton Rouge, LA
                </h2>
              </div>

              <ul className="list-disc pl-6 space-y-2 text-gray-200 text-sm md:text-base">
                <li>Planned and executed a comprehensive penetration test within a simulated Industrial Control Systems (<strong>ICS</strong>) environment</li>
                <li>Built an <strong>ICS Cyber Range</strong> for government training by configuring servers in a simulated ICS environment</li>
                <li>Developed practical knowledge of Operational Technology (<strong>OT</strong>) cybersecurity concepts</li>
              </ul>

            </div>
          </div>
        </div>


        {/* SOC Analyst */}
        <section id="soc" className="scroll-mt-28 relative flex flex-col md:flex-row items-start md:items-center"></section>
        <div className="relative flex flex-col md:flex-row items-start md:items-center">

          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full border-4 border-slate-900"></div>

          <div className="ml-12 md:ml-auto md:w-1/2 md:pl-12">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg w-2xl">

              <div className="flex justify-between mb-1">
                <h1 className="text-2xl font-bold">
                  SOC Analyst Tier 2
                </h1>
                <h2 className="text-gray-300 text-sm md:text-base">
                  October 2024 – Present
                </h2>
              </div>

              <div className="flex justify-between mb-1">
                <h2 className="font-semibold text-purple-300 text-md">
                  LONI
                </h2>
                <h2 className="text-gray-300 text-sm md:text-base">
                  Baton Rouge, LA
                </h2>
              </div>

              <ul className="list-disc pl-6 space-y-2 text-gray-200 text-sm md:text-base">
                <li>Analyze and triage over 4,000 security tickets across 30 clients leveraging <strong>Splunk ES</strong> and <strong>Splunk SOAR</strong></li>
                <li>Optimize detection searches to improve alert accuracy, reduce false positives, and strengthen threat detection</li>
                <li>Design dashboards and custom search queries utilizing <strong>SPL</strong> to support in-depth event analysis</li>
                <li>Escalate to and communicate with clients performing remediation as necessary</li>
                <li>Validate Tier 1 Analyst escalations and provide real-time guidance during ticket investigations</li>
                <li>Conduct quality assessments and train analysts to improve response accuracy and performance</li>
              </ul>

            </div>
          </div>
        </div>


        {/* Research */}
        <section id="research" className="scroll-mt-28 relative flex flex-col md:flex-row items-start md:items-center"></section>
        <div className="relative flex flex-col md:flex-row items-start md:items-center">

          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-purple-400 rounded-full border-4 border-slate-900"></div>

          <div className="ml-12 md:ml-0 md:w-1/2 md:pr-12">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg w-2xl -ml-35">

              <div className="flex justify-between mb-1">
                <h1 className="text-2xl font-bold">
                  AI/ML Research Assistant
                </h1>
                <h2 className="text-gray-300 text-sm md:text-base">
                  September 2025 – September 2026
                </h2>
              </div>

              <div className="flex justify-between mb-1">
                <h2 className="font-semibold text-purple-300 text-md">
                  Louisiana State University
                </h2>
                <h2 className="text-gray-300 text-sm md:text-base">
                  Baton Rouge, LA
                </h2>
              </div>

              <ul className="list-disc pl-6 space-y-2 text-gray-200 text-sm md:text-base">
                <li>Evaluated and benchmarked locally deployed <strong>LLMs</strong> against a proprietary custom model</li>
                <li>Created high-quality datasets to train <strong>LLM</strong>-based Agents for identifying malicious activity on websites and social media</li>
                <li>Performed structured <strong>OSINT</strong> collection to gather real-world examples for supervised learning workflows</li>
              </ul>

            </div>
          </div>
        </div>


        {/* SSL Outreach Chair */}
        <section id="ssl" className="scroll-mt-28 relative flex flex-col md:flex-row items-start md:items-center"></section>
        <div className="relative flex flex-col md:flex-row items-start md:items-center">

          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-green-400 rounded-full border-4 border-slate-900"></div>

          <div className="ml-12 md:ml-auto md:w-1/2 md:pl-12">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg w-2xl">

              <div className="flex justify-between mb-1">
                <h1 className="text-2xl font-bold">
                  Outreach Chair
                </h1>
                <h2 className="text-gray-300 text-sm md:text-base">
                  May 2025 – Present
                </h2>
              </div>

              <div className="flex justify-between mb-1">
                <h2 className="font-semibold text-purple-300 text-md">
                  Security Society at LSU
                </h2>
                <h2 className="text-gray-300 text-sm md:text-base">
                  Baton Rouge, LA
                </h2>
              </div>

              <ul className="list-disc pl-6 space-y-2 text-gray-200 text-sm md:text-base">
                <li>Collaborate with fellow club officers to plan and execute cybersecurity club meetings and activities</li>
                <li>Facilitate active learning by leading home lab infrastructure projects and guiding underclassmen</li>
                <li>Present cybersecurity concepts and practical skills to underclassmen to support technical learning and engagement</li>
                <li>Communicate with external companies and individuals to foster a relationship and establish connections</li>
              </ul>

            </div>
          </div>
        </div>


        {/* IT */}
        <section id="it" className="scroll-mt-28 relative flex flex-col md:flex-row items-start md:items-center"></section>
        <div className="relative flex flex-col md:flex-row items-start md:items-center">

          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-yellow-400 rounded-full border-4 border-slate-900"></div>

          <div className="ml-12 md:ml-0 md:w-1/2 md:pr-12">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg w-2xl -ml-35">

              <div className="flex justify-between mb-1">
                <h1 className="text-2xl font-bold">
                  IT Summer Intern
                </h1>
                <h2 className="text-gray-300 text-sm md:text-base">
                  February 2024 – August 2024
                </h2>
              </div>

              <div className="flex justify-between mb-1">
                <h2 className="font-semibold text-blue-400 text-md">
                  VeraPro
                </h2>
                <h2 className="text-gray-300 text-sm md:text-base">
                  Gonzales, LA
                </h2>
              </div>

              <ul className="list-disc pl-6 space-y-2 text-gray-200 text-sm md:text-base">
                <li>Enlisted for a project to image 12,000 <strong>Lenovo</strong> devices using hard keys to prepare for the upcoming school year</li>
                <li>Performed various hardware repairs of student devices to improve device lifecycle</li>
                <li>Fixed diverse software, account, and permission issues improving student and staff productivity</li>
              </ul>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

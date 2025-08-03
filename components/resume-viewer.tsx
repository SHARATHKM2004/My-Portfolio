"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Eye, Download } from "lucide-react"

export function ResumeViewer() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600">
          <Eye className="mr-2 h-5 w-5" /> View Resume
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Resume - Sharath K M</span>
            <Button variant="outline" size="sm" onClick={() => window.open("/resume.pdf", "_blank")} className="ml-4">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </DialogTitle>
        </DialogHeader>
        <div className="w-full h-[80vh] overflow-auto">
          <div className="bg-white p-8 text-black text-sm leading-relaxed">
            <div className="max-w-4xl mx-auto">
              {/* Header */}
              <div className="text-center mb-6">
                <h1 className="text-3xl font-bold mb-2">Sharath K M</h1>
                <div className="flex justify-center items-center gap-4 text-gray-600 flex-wrap">
                  <span>+91 9380171942</span>
                  <span>sharathkmsharu2004@gmail.com</span>
                  <span>LinkedIn: My LinkedIn</span>
                  <span>GitHub: My GitHub</span>
                </div>
              </div>

              {/* Summary */}
              <section className="mb-6">
                <h2 className="text-xl font-bold mb-3 border-b-2 border-gray-300 pb-1">Summary</h2>
                <p>
                  Interested in system design and technological innovation, with a focus on contributing to impactful
                  engineering projects. Eager to apply theoretical knowledge to real-world challenges and grow through
                  practical experience.
                </p>
              </section>

              {/* Education */}
              <section className="mb-6">
                <h2 className="text-xl font-bold mb-3 border-b-2 border-gray-300 pb-1">Education</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">REVA University</h3>
                        <p>Bachelor of Technology in Computer Science and Engineering</p>
                      </div>
                      <span className="text-gray-600">Nov 2022 – Aug 2026</span>
                    </div>
                    <ul className="mt-2 ml-4">
                      <li>• CGPA: 9.5</li>
                      <li>
                        • Coursework: OOPS, Operating Systems, DBMS, Computer Networks, Agile Development, AI and ML
                      </li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">DVS PU College, Bharamasagara</h3>
                        <p>Pre-University Education (PCMB)</p>
                      </div>
                      <span className="text-gray-600">June 2020 – June 2022</span>
                    </div>
                    <ul className="mt-2 ml-4">
                      <li>• Percentage: 98.60% | 6th State Rank, Karnataka</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Experience */}
              <section className="mb-6">
                <h2 className="text-xl font-bold mb-3 border-b-2 border-gray-300 pb-1">Experience</h2>
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">AIML Intern</h3>
                      <p>Infosys Springboard, Bengaluru, India</p>
                    </div>
                    <span className="text-gray-600">May 2024 – Aug 2024</span>
                  </div>
                  <ul className="mt-2 ml-4">
                    <li>
                      • Worked on MediScan: an AI-powered medical image analysis system achieving 97% diagnostic
                      accuracy.
                    </li>
                    <li>
                      • Contributed to a CNN-based diagnostic tool with a user-friendly interface for early disease
                      detection.
                    </li>
                  </ul>
                </div>
              </section>

              {/* Projects */}
              <section className="mb-6">
                <h2 className="text-xl font-bold mb-3 border-b-2 border-gray-300 pb-1">Projects</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold">MediQuest: AI-Powered Healthcare Companion</h3>
                      <span className="text-gray-600">Sep 2023 - Dec 2023</span>
                    </div>
                    <ul className="mt-1 ml-4">
                      <li>
                        • Designed a real-time health assistant platform by incorporating user feedback into accessible,
                        intuitive features.
                      </li>
                      <li>
                        • Integrated frontend, backend, and ML capabilities to deliver a seamless and interactive
                        healthcare experience.
                      </li>
                      <li>• Tech Stack: Streamlit, Python, Falcon-180TB Model, Overpass API, Axios.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold">TradeSimx: No-Code Algorithmic Trading Backtesting Platform</h3>
                      <span className="text-gray-600">Jan 2025 - Feb 2025</span>
                    </div>
                    <ul className="mt-1 ml-4">
                      <li>
                        • Created a full-stack simulation tool for testing trading strategies with real-time market data
                        and visual insights.
                      </li>
                      <li>
                        • Enabled paper trading, technical indicators, and historical data analysis through financial
                        APIs.
                      </li>
                      <li>• Tech Stack: HTML, CSS, JavaScript, React js, Python, Chart.js, Binance API, Node.js.</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Technical Skills */}
              <section className="mb-6">
                <h2 className="text-xl font-bold mb-3 border-b-2 border-gray-300 pb-1">Technical Skills</h2>
                <div className="space-y-2">
                  <div>
                    <strong>Languages:</strong> C, SQL, Java, Python
                  </div>
                  <div>
                    <strong>AI/ML & GenAI:</strong> Scikit-learn, OpenCV, HuggingFace, LangChain, Prompt Engineering,
                    Pandas, NumPy
                  </div>
                  <div>
                    <strong>Libraries & Tools:</strong> Matplotlib, Seaborn, Plotly, Power BI, Jupyter, Streamlit,
                    Github, Microsoft Azure (Beginner)
                  </div>
                  <div>
                    <strong>Web Technologies:</strong> HTML, CSS, JavaScript
                  </div>
                </div>
              </section>

              {/* Certifications */}
              <section className="mb-6">
                <h2 className="text-xl font-bold mb-3 border-b-2 border-gray-300 pb-1">Certifications</h2>
                <div className="space-y-2">
                  <div>
                    • <strong>SQL Injection to CyberSecurity</strong> – Udemy (Nov 2023)
                  </div>
                  <div>
                    • <strong>Introduction to Database Systems</strong> – NPTEL (Apr 2024)
                  </div>
                  <div>
                    • <strong>Fundamental Algorithms: Design and Analysis</strong> – NPTEL (Apr 2025)
                  </div>
                  <div>
                    • <strong>Computer Networks and Internet Protocols</strong> – NPTEL (Apr 2025)
                  </div>
                </div>
              </section>

              {/* Publications */}
              <section className="mb-6">
                <h2 className="text-xl font-bold mb-3 border-b-2 border-gray-300 pb-1">Publications</h2>
                <div className="space-y-3">
                  <div>
                    <strong>Sharath K M</strong>, et al. "MediQuest: Intelligent System for Personalized Patient Care
                    Solutions." Proceedings of ICETSE 2025, Nov 2025. (Scopus-indexed, published)
                  </div>
                  <div>
                    <strong>Sharath K M</strong>, et al. "Democratizing Quantitative Finance: TradeSimx for Accessible,
                    Accurate, and Modular Strategy Testing." Proceedings of ICWITE 2025, IEEE Conference, Bangalore, Sep
                    2025. (Accepted)
                  </div>
                </div>
              </section>

              {/* Achievements */}
              <section className="mb-6">
                <h2 className="text-xl font-bold mb-3 border-b-2 border-gray-300 pb-1">Achievements</h2>
                <div className="space-y-3">
                  <div>
                    <strong>6th State Rank in Karnataka</strong> and District Topper (Chitradurga) in II PUC Board Exams
                    (June 2022)
                  </div>
                  <div>
                    <strong>Winner: HackHorizon 2.0</strong> organized by REVA University with a project TradeSimx (Feb
                    2025)
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

import { Navbar } from "@/components/navbar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Instagram,
  ExternalLink,
  Calendar,
  GraduationCap,
  Briefcase,
  Code,
  Database,
  Brain,
  Server,
  Send,
  BookOpen,
} from "lucide-react"
import Link from "next/link"
import { ResumeViewer } from "@/components/resume-viewer"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-gray-800 dark:text-gray-100">
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-4 pt-16">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
            <h1 className="text-5xl font-bold mb-4 text-blue-600 dark:text-blue-500">Sharath K M</h1>
            <p className="text-xl text-gray-500 dark:text-gray-400 mb-6">Full-Stack Developer & AI/ML Enthusiast</p>
            <p className="text-lg mb-8 max-w-xl leading-relaxed">
              Aspiring Full-stack and AI/ML enthusiast with hands-on experience in building scalable web applications
              using React, Node.js, and Python. Strong in problem-solving, database integration, and deploying
              AI-powered features using GenAI frameworks.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8">
              <ResumeViewer />
              <Button variant="outline" size="lg" asChild>
                <Link href="https://github.com" target="_blank" className="flex items-center gap-2">
                  <Github className="w-5 h-5" />
                  GitHub
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="https://linkedin.com" target="_blank" className="flex items-center gap-2">
                  <Linkedin className="w-5 h-5" />
                  LinkedIn
                </Link>
              </Button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-xl border-4 border-blue-500 dark:border-blue-400">
              <img src="/images/profile.jpg" alt="Sharath K M" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">About Me</h2>
            <div className="h-1 w-20 bg-blue-600 dark:bg-blue-500 mx-auto mb-8"></div>
            <p className="text-lg mb-6">
              I'm a Computer Science student at REVA University with a passion for building innovative solutions using
              cutting-edge technologies. My journey in tech began with a strong foundation in mathematics and
              programming, which has evolved into expertise in full-stack development and AI/ML.
            </p>
            <p className="text-lg mb-8">
              I specialize in creating scalable web applications and AI-powered tools that solve real-world problems.
              With experience in hackathons and internships, I've developed a collaborative approach to software
              development and a keen eye for user-centered design.
            </p>

            <div className="grid grid-cols-3 gap-6 mt-12">
              <div className="p-6 rounded-lg bg-white dark:bg-gray-800 shadow-md">
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-500">9.6</p>
                <p className="text-gray-600 dark:text-gray-400">GPA</p>
              </div>
              <div className="p-6 rounded-lg bg-white dark:bg-gray-800 shadow-md">
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-500">5+</p>
                <p className="text-gray-600 dark:text-gray-400">Projects</p>
              </div>
              <div className="p-6 rounded-lg bg-white dark:bg-gray-800 shadow-md">
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-500">4+</p>
                <p className="text-gray-600 dark:text-gray-400">Hackathons</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4 flex items-center justify-center gap-3">
              <GraduationCap className="w-8 h-8 text-blue-600 dark:text-blue-500" />
              Education
            </h2>
            <div className="h-1 w-20 bg-blue-600 dark:bg-blue-500 mx-auto mb-12"></div>

            <div className="border-l-2 border-blue-600 dark:border-blue-500 pl-6 ml-3 space-y-10">
              <div className="relative">
                <div className="absolute -left-[31px] w-6 h-6 bg-blue-600 dark:bg-blue-500 rounded-full"></div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-semibold">B.TECH in Computer Science</h4>
                      <p className="text-blue-600 dark:text-blue-500">REVA University, Bengaluru</p>
                    </div>
                    <div className="mt-2 md:mt-0 space-y-2">
                      <Badge variant="secondary" className="w-fit flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Nov 2022 – Aug 2026
                      </Badge>
                      <p className="font-semibold text-green-600 dark:text-green-500">GPA: 9.6/10.0</p>
                    </div>
                  </div>
                  <p>
                    <strong>Coursework:</strong> Computer Architecture, Computational Theory, Data Analysis, Software
                    Engineering, Operating Systems, Data Structures and Algorithms, Artificial Intelligence, Machine
                    Learning
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] w-6 h-6 bg-green-600 dark:bg-green-500 rounded-full"></div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-semibold">Pre-University Education (PCMB)</h4>
                      <p className="text-green-600 dark:text-green-500">DVS PU College, Bharamasagara</p>
                    </div>
                    <div className="mt-2 md:mt-0 space-y-2">
                      <Badge variant="secondary" className="w-fit flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Jun 2020 – Apr 2022
                      </Badge>
                      <p className="font-semibold text-green-600 dark:text-green-500">Percentage: 98.6%</p>
                    </div>
                  </div>
                  <p>
                    <strong>Subjects:</strong> Physics, Chemistry, Mathematics, Biology
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] w-6 h-6 bg-purple-600 dark:bg-purple-500 rounded-full"></div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-semibold">SSLC</h4>
                      <p className="text-purple-600 dark:text-purple-500">DVS ENG MED SCHOOL Bharamasagara</p>
                    </div>
                    <div className="mt-2 md:mt-0 space-y-2">
                      <Badge variant="secondary" className="w-fit flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Jun 2019 – Apr 2020
                      </Badge>
                      <p className="font-semibold text-green-600 dark:text-green-500">Percentage: 94.72%</p>
                    </div>
                  </div>
                  <p>
                    <strong>Board:</strong> Karnataka Secondary Education Examination Board (KSEEB)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4 flex items-center justify-center gap-3">
              <Code className="w-8 h-8 text-blue-600 dark:text-blue-500" />
              Projects
            </h2>
            <div className="h-1 w-20 bg-blue-600 dark:bg-blue-500 mx-auto mb-12"></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-all hover:scale-105 border border-gray-200 dark:border-gray-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl">MediQuest</CardTitle>
                  <CardDescription>AI-Powered Healthcare Companion</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-40 bg-white dark:bg-gray-800 rounded-md mb-4 flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/projects/mediquest-logo.png"
                      alt="MediQuest - AI Healthcare Companion"
                      className="h-full object-contain"
                    />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                    Developed a full-stack AI-powered healthcare platform offering real-time symptom analysis, diet
                    planning, emergency support, and an interactive AI chatbot.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">React.js</Badge>
                    <Badge variant="secondary">Streamlit</Badge>
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">OpenAI</Badge>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="default" className="flex-1">
                      Demo <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      GitHub <Github className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all hover:scale-105 border border-gray-200 dark:border-gray-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl">TradeSimx</CardTitle>
                  <CardDescription>Algorithmic Trading Platform</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-40 bg-white dark:bg-gray-800 rounded-md mb-4 flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/projects/tradesimx-preview.jpeg"
                      alt="TradeSimx - Algorithmic Trading Platform"
                      className="w-full object-cover"
                    />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                    Built a full-stack stock market simulation platform featuring strategy backtesting, technical
                    indicators, and a real-time paper trading interface.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">JavaScript</Badge>
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">Flask</Badge>
                    <Badge variant="secondary">Chart.js</Badge>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="default" className="flex-1">
                      Demo <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      GitHub <Github className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all hover:scale-105 border border-gray-200 dark:border-gray-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl">MediScan</CardTitle>
                  <CardDescription>AI Medical Image Diagnosis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-40 bg-white dark:bg-gray-800 rounded-md mb-4 flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/projects/mediscan-logo.png"
                      alt="MediScan - AI Medical Image Diagnosis"
                      className="h-full object-contain"
                    />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                    Developed an AI-driven medical image analysis system enabling accurate disease detection from X-rays
                    and CT scans using deep learning.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">TensorFlow</Badge>
                    <Badge variant="secondary">OpenCV</Badge>
                    <Badge variant="secondary">Streamlit</Badge>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="default" className="flex-1">
                      Demo <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      GitHub <Github className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all hover:scale-105 border border-gray-200 dark:border-gray-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl">CarboConscious</CardTitle>
                  <CardDescription>Carbon Footprint Tracker</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-40 bg-white dark:bg-gray-800 rounded-md mb-4 flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/projects/carboconscious-logo.png"
                      alt="CarboConscious - Carbon Footprint Tracker"
                      className="h-full object-contain"
                    />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                    Built an AI-powered application to monitor and analyze individual carbon footprints with predictive
                    analytics for personalized recommendations.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">Streamlit</Badge>
                    <Badge variant="secondary">OpenAI API</Badge>
                    <Badge variant="secondary">Pandas</Badge>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="default" className="flex-1">
                      Demo <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      GitHub <Github className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all hover:scale-105 border border-gray-200 dark:border-gray-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl">Green Bengaluru</CardTitle>
                  <CardDescription>Environmental Sustainability Platform</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-40 bg-white dark:bg-gray-800 rounded-md mb-4 flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/projects/green-bengaluru-logo.png"
                      alt="Green Bengaluru - Environmental Sustainability Platform"
                      className="h-full object-contain"
                    />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                    Developed an environmental sustainability platform addressing Bengaluru's climate challenges through
                    IoT sensors, data analytics, and community engagement features for a greener future.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">Streamlit</Badge>
                    <Badge variant="secondary">IoT</Badge>
                    <Badge variant="secondary">Data Analytics</Badge>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="default" className="flex-1">
                      Demo <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent" asChild>
                      <Link href="https://github.com/SHARATHKM2004/Eco-Hack" target="_blank">
                        GitHub <Github className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all hover:scale-105 border border-gray-200 dark:border-gray-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl">GenAIlytics</CardTitle>
                  <CardDescription>GenAI-Powered Data Insight Generator</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-40 bg-white dark:bg-gray-800 rounded-md mb-4 flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/projects/genalytics-logo.png"
                      alt="GenAIlytics - GenAI-Powered Data Insight Generator"
                      className="h-full object-contain"
                    />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                    Built a generative AI-powered tool to analyze datasets, generate visualizations, and derive insights
                    from natural language queries using the latest LLM technology.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">Pandas</Badge>
                    <Badge variant="secondary">Matplotlib</Badge>
                    <Badge variant="secondary">OpenAI API</Badge>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="default" className="flex-1">
                      Demo <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      GitHub <Github className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4 flex items-center justify-center gap-3">
              <Brain className="w-8 h-8 text-blue-600 dark:text-blue-500" />
              Skills
            </h2>
            <div className="h-1 w-20 bg-blue-600 dark:bg-blue-500 mx-auto mb-12"></div>

            <div className="grid gap-8">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Code className="w-5 h-5 text-blue-600 dark:text-blue-500" />
                  Programming Languages
                </h3>
                <div className="flex flex-wrap gap-3">
                  {["C", "SQL", "Java", "Python"].map((skill) => (
                    <div
                      key={skill}
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center gap-2 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Server className="w-5 h-5 text-green-600 dark:text-green-500" />
                  Libraries & Tools
                </h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Matplotlib",
                    "Seaborn",
                    "Plotly",
                    "Power BI",
                    "Jupyter",
                    "Streamlit",
                    "Github",
                    "Microsoft Azure",
                  ].map((skill) => (
                    <div
                      key={skill}
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center gap-2 hover:bg-green-100 dark:hover:bg-green-900 transition-colors"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Database className="w-5 h-5 text-purple-600 dark:text-purple-500" />
                  Web Technologies
                </h3>
                <div className="flex flex-wrap gap-3">
                  {["HTML", "CSS", "JavaScript"].map((skill) => (
                    <div
                      key={skill}
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center gap-2 hover:bg-purple-100 dark:hover:bg-purple-900 transition-colors"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-orange-600 dark:text-orange-500" />
                  AI/ML & GenAI
                </h3>
                <div className="flex flex-wrap gap-3">
                  {["Scikit-learn", "OpenCV", "HuggingFace", "LangChain", "Prompt Engineering", "Pandas", "NumPy"].map(
                    (skill) => (
                      <div
                        key={skill}
                        className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center gap-2 hover:bg-orange-100 dark:hover:bg-orange-900 transition-colors"
                      >
                        {skill}
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4 flex items-center justify-center gap-3">
              <Briefcase className="w-8 h-8 text-blue-600 dark:text-blue-500" />
              Experience
            </h2>
            <div className="h-1 w-20 bg-blue-600 dark:bg-blue-500 mx-auto mb-12"></div>

            <div className="space-y-12">
              {/* Work Experience */}
              <div>
                <h3 className="text-2xl font-semibold mb-6">Work Experience</h3>
                <div className="border-l-2 border-blue-600 dark:border-blue-500 pl-6 ml-3 space-y-10">
                  <div className="relative">
                    <div className="absolute -left-[31px] w-6 h-6 bg-blue-600 dark:bg-blue-500 rounded-full"></div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div>
                          <h4 className="text-xl font-semibold">Intern</h4>
                          <p className="text-blue-600 dark:text-blue-500">Infosys Springboard - Bengaluru</p>
                        </div>
                        <Badge variant="secondary" className="mt-2 md:mt-0 w-fit flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          May 2024 – Aug 2024
                        </Badge>
                      </div>
                      <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-blue-600 dark:bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          Worked on MediScan AI-Powered Medical Image Analysis for Disease Diagnosis, leveraging AI and
                          machine learning for medical image analysis, achieving 97% accuracy.
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-blue-600 dark:bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          Contributed to building a CNN-based diagnostic tool with a user-friendly interface to aid
                          healthcare professionals in early diagnosis.
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-blue-600 dark:bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          Gained hands-on experience in model training, data visualization, and collaborative teamwork
                          to enhance healthcare solutions.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Achievements - Sorted by Date */}
              <div>
                <h3 className="text-2xl font-semibold mb-6">Achievements</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Link href="/achievements/state-rank-2022">
                    <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-all cursor-pointer h-full">
                      <CardHeader>
                        <CardTitle className="text-lg text-purple-600 dark:text-purple-500">
                          🏅 State 6th Rank – II PUC
                        </CardTitle>
                        <CardDescription>April 2022</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>
                          Secured 6th rank in Karnataka state and topped Chitradurga district in the II PUC Board
                          Examinations.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/achievements/hack-kshetra-2024">
                    <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-all cursor-pointer h-full">
                      <CardHeader>
                        <CardTitle className="text-lg text-blue-600 dark:text-blue-500">
                          🥈 Hack Kshetra National Level Hackathon
                        </CardTitle>
                        <CardDescription>Oct 2024</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>Selected among top teams nationwide for building a healthcare-focused AI assistant.</p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/achievements/ecohack-bengaluru-2024">
                    <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-all cursor-pointer h-full">
                      <CardHeader>
                        <CardTitle className="text-lg text-green-600 dark:text-green-500">
                          🌱 EcoHack Bengaluru
                        </CardTitle>
                        <CardDescription>Nov 2024</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>
                          Designed an award-winning project addressing Bengaluru's environmental and climate management
                          issues.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/achievements/aitm-codefest-2025">
                    <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-all cursor-pointer h-full">
                      <CardHeader>
                        <CardTitle className="text-lg text-purple-600 dark:text-purple-500">
                          🚀 AITM CodeFest 2025 - Qualified
                        </CardTitle>
                        <CardDescription>Jan 2025</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>
                          Team Tech_Tacklers qualified for finals after 24-hour coding marathon. Selected among top 32
                          teams nationally for the offline round.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/achievements/hackhorizon-2025">
                    <Card className="border-l-4 border-l-yellow-500 hover:shadow-lg transition-all cursor-pointer h-full">
                      <CardHeader>
                        <CardTitle className="text-lg text-yellow-600 dark:text-yellow-500">
                          🏆 HackHorizon-2.0 Winners
                        </CardTitle>
                        <CardDescription>Feb 2025</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>
                          Won the HackHorizon-2.0 organized by CSA Dept REVA University by building a No-code
                          Algorithmic Backtesting Platform for early Traders.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/achievements/sap-hackfest-2025">
                    <Card className="border-l-4 border-l-orange-500 hover:shadow-lg transition-all cursor-pointer h-full">
                      <CardHeader>
                        <CardTitle className="text-lg text-orange-600 dark:text-orange-500">
                          🎯 SAP HackFest 2025 - State Hub Qualified
                        </CardTitle>
                        <CardDescription>May 2025</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>
                          Qualified for State Hub round from regional round in SAP HackFest 2025, focusing on enterprise
                          solutions and digital transformation using SAP technologies.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              </div>

              {/* Certifications - Sorted by Date */}
              <div>
                <h3 className="text-2xl font-semibold mb-6">Certifications</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <Link href="/certifications/sql-injection-cybersecurity">
                    <Card className="hover:shadow-lg transition-all cursor-pointer">
                      <CardHeader>
                        <CardTitle className="text-lg">SQL Injection Cybersecurity Course</CardTitle>
                        <CardDescription>Udemy • November 2023</CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                  <Link href="/certifications/database-systems">
                    <Card className="hover:shadow-lg transition-all cursor-pointer">
                      <CardHeader>
                        <CardTitle className="text-lg">Introduction to Database Systems</CardTitle>
                        <CardDescription>NPTEL • April 2024</CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                  <Link href="/certifications/algorithms-design-analysis">
                    <Card className="hover:shadow-lg transition-all cursor-pointer">
                      <CardHeader>
                        <CardTitle className="text-lg">Fundamental Algorithms-Design and Analysis</CardTitle>
                        <CardDescription>NPTEL • February 2025</CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                  <Link href="/certifications/computer-networks">
                    <Card className="hover:shadow-lg transition-all cursor-pointer">
                      <CardHeader>
                        <CardTitle className="text-lg">Compute Networks and Internet Protocols</CardTitle>
                        <CardDescription>NPTEL • May 2025</CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                </div>
              </div>

              {/* Events Participated - Sorted by Date */}
              <div>
                <h3 className="text-2xl font-semibold mb-6">Events Participated</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <Link href="/events/mathworks-community-2024">
                    <Card className="border-l-4 border-l-orange-500 hover:shadow-lg transition-all cursor-pointer h-full">
                      <CardHeader>
                        <CardTitle className="text-lg text-orange-600 dark:text-orange-500">
                          🧠 MathWorks Community Event - Embracing AI in Engineering
                        </CardTitle>
                        <CardDescription>Feb 2024</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>
                          Participated in MathWorks community event on AI in Engineering at MathWorks India office,
                          focusing on industry applications and professional development.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/events/ieee-bharat-6g-summit-2024">
                    <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-all cursor-pointer h-full">
                      <CardHeader>
                        <CardTitle className="text-lg text-blue-600 dark:text-blue-500">
                          📡 IEEE BHARAT 6G SUMMIT 2024
                        </CardTitle>
                        <CardDescription>Aug 2024</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>
                          Participated in the second edition of IEEE BHARAT 6G SUMMIT at IIIT Bangalore, exploring
                          future telecommunications technologies, AI in telco operations, and 6G network possibilities.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/events/bengaluru-space-expo-2024">
                    <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-all cursor-pointer h-full">
                      <CardHeader>
                        <CardTitle className="text-lg text-blue-600 dark:text-blue-500">
                          🚀 8th Bengaluru Space Expo 2024
                        </CardTitle>
                        <CardDescription>Sep 2024</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>
                          Participated in India's premier space technology exhibition at BIEC, Bengaluru. Explored
                          cutting-edge space technologies, ISRO missions, satellite systems, and interacted with space
                          industry professionals.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/events/anveshana-2025">
                    <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-all cursor-pointer h-full">
                      <CardHeader>
                        <CardTitle className="text-lg text-purple-600 dark:text-purple-500">
                          🔍 ANVESHANA - 2025: Quest for Discovery
                        </CardTitle>
                        <CardDescription>Apr 2025</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>
                          Participated in an Inter-collegiate Project Expo at RNSIT, jointly organized by the Department
                          of CSE (Data Science) and IEEE Information Theory Society, showcasing innovative projects and
                          research.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4 flex items-center justify-center gap-3">
              <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-500" />
              Publications
            </h2>
            <div className="h-1 w-20 bg-blue-600 dark:bg-blue-500 mx-auto mb-12"></div>

            <div className="space-y-6">
              <Card className="border-l-4 border-l-green-500">
                <CardHeader>
                  <CardTitle className="text-lg text-green-600 dark:text-green-500">
                    MediQuest: Intelligent System for Personalized Patient Care Solutions
                  </CardTitle>
                  <CardDescription>
                    <strong>Sharath K M</strong>, et al. • Proceedings of ICETSE 2025 • November 2025
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">Scopus-indexed</Badge>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      Published
                    </Badge>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">
                    Research paper on an intelligent healthcare system that provides personalized patient care solutions
                    through AI-powered symptom analysis and treatment recommendations.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardTitle className="text-lg text-blue-600 dark:text-blue-500">
                    Democratizing Quantitative Finance: TradeSimx for Accessible, Accurate, and Modular Strategy Testing
                  </CardTitle>
                  <CardDescription>
                    <strong>Sharath K M</strong>, et al. • Proceedings of ICWITE 2025, IEEE Conference • September 2025
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">IEEE Conference</Badge>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      Accepted
                    </Badge>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">
                    Paper presenting TradeSimx, a no-code algorithmic trading platform that democratizes access to
                    quantitative finance tools for retail traders and beginners.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4 flex items-center justify-center gap-3">
              <Mail className="w-8 h-8 text-blue-600 dark:text-blue-500" />
              Contact Me
            </h2>
            <div className="h-1 w-20 bg-blue-600 dark:bg-blue-500 mx-auto mb-12"></div>

            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Get In Touch</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-blue-600 dark:text-blue-500" />
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Email</p>
                      <p className="font-medium">kmsharath@ieee.org</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <Phone className="w-6 h-6 text-blue-600 dark:text-blue-500" />
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Phone</p>
                      <p className="font-medium">+91 9380171942</p>
                    </div>
                  </div>

                  <div className="pt-6">
                    <h4 className="text-lg font-semibold mb-4">Connect With Me</h4>
                    <div className="flex gap-4">
                      <Link
                        href="https://github.com"
                        target="_blank"
                        className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                      >
                        <Github className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                      </Link>
                      <Link
                        href="https://linkedin.com/in/sharath-km"
                        target="_blank"
                        className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                      >
                        <Linkedin className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                      </Link>
                      <Link
                        href="https://www.instagram.com/sharath_km_12/profilecard/?igsh=bmNib2l5cm9zYW4y"
                        target="_blank"
                        className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                      >
                        <Instagram className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-semibold mb-6">Send Me a Message</h3>
                <form className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-500 dark:bg-gray-700"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-500 dark:bg-gray-700"
                      placeholder="Your Email"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-500 dark:bg-gray-700"
                      placeholder="Your Message"
                    ></textarea>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600">
                    Send Message <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="mb-4">© 2025 Sharath KM. Built with ❤️ using Next.js & Tailwind.</p>
            <div className="flex justify-center gap-4">
              <Link
                href="https://github.com"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link
                href="https://linkedin.com/in/sharath-km"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Medal, Brain, Heart } from "lucide-react"
import Link from "next/link"

export default function HackKshetra2024() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-gray-800 dark:text-gray-100">
      <div className="container mx-auto px-4 py-8">
        <Button variant="outline" asChild className="mb-6">
          <Link href="/#experience" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </Button>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Medal className="w-16 h-16 text-blue-500" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-blue-600 dark:text-blue-500">
              🥈 Hack Kshetra National Level Hackathon
            </h1>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Calendar className="w-4 h-4 mr-2" />
              October 2024
            </Badge>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Achievement Overview</CardTitle>
              <CardDescription>National Level Healthcare Innovation Challenge</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">
                Selected among the top teams nationwide at Hack Kshetra, a prestigious national-level hackathon focused
                on healthcare innovation. Our team developed MediQuest, an AI-powered healthcare companion that
                revolutionizes patient care through intelligent symptom analysis and personalized health
                recommendations.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-red-600" />
                    Project: MediQuest
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• AI-powered symptom analysis</li>
                    <li>• Personalized diet planning</li>
                    <li>• Emergency support system</li>
                    <li>• Interactive AI chatbot</li>
                    <li>• Real-time health monitoring</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Brain className="w-5 h-5 text-purple-600" />
                    Innovation & Impact
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• Competed against 200+ teams nationally</li>
                    <li>• Focus on accessible healthcare</li>
                    <li>• AI-driven health insights</li>
                    <li>• User-centric design approach</li>
                    <li>• Potential for rural healthcare</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge>React.js</Badge>
                  <Badge>Streamlit</Badge>
                  <Badge>Python</Badge>
                  <Badge>JavaScript</Badge>
                  <Badge>Chart.js</Badge>
                  <Badge>Axios</Badge>
                  <Badge>OpenAI API</Badge>
                  <Badge>Machine Learning</Badge>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                <h3 className="text-xl font-semibold mb-3 text-blue-800 dark:text-blue-200">Recognition</h3>
                <p className="text-blue-700 dark:text-blue-300">
                  Being selected as finalists in this national-level competition validated our approach to solving
                  healthcare challenges through technology. The judges appreciated our focus on making healthcare
                  accessible and the practical implementation of AI in medical assistance.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Achievement Gallery</CardTitle>
              <CardDescription>Hack Kshetra 2024 Experience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Certificates & Recognition</h4>
                    <div className="aspect-video">
                      <img
                        src="/images/achievements/hack-kshetra-certificate.png"
                        alt="Hack Kshetra 2024 Certificates"
                        className="w-full h-full object-cover rounded-lg shadow-md border"
                      />
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Official certificates and medal from Hack Kshetra 2024 national level hackathon, recognizing
                      participation and achievement in the healthcare innovation challenge.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Team at Hack Kshetra</h4>
                    <div className="aspect-video">
                      <img
                        src="/images/achievements/hack-kshetra-team.png"
                        alt="Hack Kshetra 2024 Team Photo"
                        className="w-full h-full object-cover rounded-lg shadow-md border"
                      />
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Team photo at the Hack Kshetra 2024 venue, showcasing the collaborative spirit and innovative
                      environment of the national level hackathon.
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Hackathon in Action</h4>
                  <img
                    src="/images/achievements/hack-kshetra-working.jpeg"
                    alt="Hack Kshetra 2024 Working Session"
                    className="w-full rounded-lg shadow-md border"
                  />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Team members in official Hack Kshetra t-shirts working on the MediQuest healthcare solution during
                    the intense 24-hour coding marathon at VVCE, Mysore.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

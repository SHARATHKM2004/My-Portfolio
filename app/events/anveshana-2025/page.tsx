import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Lightbulb, Users, Award, Search } from "lucide-react"
import Link from "next/link"

export default function Anveshana2025() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-gray-800 dark:text-gray-100">
      <div className="container mx-auto px-4 py-8">
        <Button variant="outline" asChild className="mb-6 bg-transparent">
          <Link href="/#experience" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </Button>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Search className="w-16 h-16 text-purple-500" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-purple-600 dark:text-purple-500">
              🔍 ANVESHANA - 2025: Quest for Discovery
            </h1>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Calendar className="w-4 h-4 mr-2" />
              April 28, 2025
            </Badge>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Event Overview</CardTitle>
              <CardDescription>Inter-collegiate Project Expo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">
                Participated in ANVESHANA - 2025, an Inter-collegiate Project Expo with the theme "Quest for Discovery"
                held at RNS Institute of Technology (RNSIT). This prestigious event was jointly organized by the
                Department of CSE (Data Science) and IEEE Information Theory Society, Bangalore Chapter, bringing
                together students from various colleges to showcase innovative projects and research.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-600" />
                    Event Highlights
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• Inter-collegiate project presentations</li>
                    <li>• Innovation and research showcase</li>
                    <li>• Technical demonstrations</li>
                    <li>• Peer learning and collaboration</li>
                    <li>• Industry expert evaluations</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Organizing Partners
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• Department of CSE (Data Science), RNSIT</li>
                    <li>• IEEE Information Theory Society</li>
                    <li>• IEEE Bangalore Chapter</li>
                    <li>• RNS Institute of Technology</li>
                    <li>• Academic and industry mentors</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Event Details</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                    <li>
                      <strong>Date:</strong> Monday, 28th April 2025
                    </li>
                    <li>
                      <strong>Time:</strong> 10:00 AM onwards
                    </li>
                    <li>
                      <strong>Venue:</strong> Dept. of CSE (DS)
                    </li>
                    <li>
                      <strong>Location:</strong> 1st Floor, Seminar Hall
                    </li>
                  </ul>
                  <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                    <li>
                      <strong>Building:</strong> Mechanical Block, RNSIT
                    </li>
                    <li>
                      <strong>Theme:</strong> Quest for Discovery
                    </li>
                    <li>
                      <strong>Type:</strong> Inter-collegiate Project Expo
                    </li>
                    <li>
                      <strong>Focus:</strong> Innovation & Research
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
                <h3 className="text-xl font-semibold mb-3 text-purple-800 dark:text-purple-200 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Learning Experience
                </h3>
                <p className="text-purple-700 dark:text-purple-300">
                  Participating in ANVESHANA - 2025 provided an excellent platform to showcase innovative projects and
                  interact with fellow students and researchers from various institutions. The expo enhanced my
                  understanding of current trends in data science and technology, while the collaborative environment
                  fostered knowledge sharing and networking opportunities with peers and industry professionals.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Event Gallery</CardTitle>
              <CardDescription>ANVESHANA - 2025 Experience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Event Invitation</h4>
                    <img
                      src="/images/events/anveshana-2025/event-invitation.png"
                      alt="ANVESHANA 2025 Event Invitation"
                      className="w-full rounded-lg shadow-md border"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Official invitation for ANVESHANA - 2025 "Quest for Discovery" Inter-collegiate Project Expo,
                      sponsored by IEEE Bangalore Section and IEEE Information Theory Society, Bangalore Chapter.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Certificate of Participation</h4>
                    <img
                      src="/images/events/anveshana-2025/participation-certificate.png"
                      alt="ANVESHANA 2025 Participation Certificate"
                      className="w-full rounded-lg shadow-md border"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Official certificate of participation from RNS Institute of Technology for actively participating
                      in ANVESHANA 2025, signed by department heads and IEEE officials.
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Project Expo Sessions</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <img
                        src="/images/events/anveshana-2025/participants-group1.png"
                        alt="ANVESHANA 2025 Participants Group 1"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Participants during the project expo session in the computer lab, showcasing innovative projects
                        and engaging in technical discussions with peers and evaluators.
                      </p>
                    </div>
                    <div>
                      <img
                        src="/images/events/anveshana-2025/participants-group2.png"
                        alt="ANVESHANA 2025 Participants Group 2"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Team collaboration during the inter-collegiate project expo, demonstrating the collaborative
                        spirit and knowledge sharing environment of ANVESHANA 2025.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Individual Project Work</h4>
                  <img
                    src="/images/events/anveshana-2025/working-session.png"
                    alt="ANVESHANA 2025 Working Session"
                    className="w-full rounded-lg shadow-md border"
                  />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Focused project development session during ANVESHANA 2025, demonstrating dedication to innovation
                    and technical excellence in the quest for discovery at RNSIT's computer lab facility.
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

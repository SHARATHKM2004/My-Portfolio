import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Code2, Users, Coffee, Zap } from "lucide-react"
import Link from "next/link"

export default function AitmCodefest2025() {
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
              <Code2 className="w-16 h-16 text-purple-500" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-purple-600 dark:text-purple-500">
              🚀 AITM CodeFest 2025 - Qualified for Finals
            </h1>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Calendar className="w-4 h-4 mr-2" />
              January 2025
            </Badge>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Achievement Overview</CardTitle>
              <CardDescription>24-Hour Coding Marathon Success</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">
                After 24 hours of non-stop coding, debugging, and problem-solving, our team{" "}
                <strong className="text-purple-600 dark:text-purple-500">Tech_Tacklers</strong> successfully conquered
                the online round of AITM CodeFest and secured a spot in the offline finals! It was a thrilling ride
                filled with innovation, teamwork, and endless cups of coffee.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Team Tech_Tacklers
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>
                      • <strong>Sharath K M</strong> - Team Lead & Full-Stack Developer
                    </li>
                    <li>
                      • <strong>Syed Faisal</strong> - Backend Developer
                    </li>
                    <li>
                      • <strong>Vidya R Rathod</strong> - Frontend Developer
                    </li>
                    <li>
                      • <strong>Tanushree Kilari</strong> - UI/UX Designer
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-600" />
                    Challenge Highlights
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• 24-hour non-stop coding marathon</li>
                    <li>• Qualified among top 32 teams nationally</li>
                    <li>• Complex problem-solving under pressure</li>
                    <li>• Innovative solution development</li>
                    <li>• Advanced to offline finals</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Coffee className="w-5 h-5 text-brown-600" />
                  The 24-Hour Journey
                </h3>
                <div className="space-y-3 text-gray-700 dark:text-gray-300">
                  <p>
                    <strong>Hour 0-6:</strong> Problem analysis, team coordination, and initial solution design
                  </p>
                  <p>
                    <strong>Hour 6-12:</strong> Core development phase with parallel coding streams
                  </p>
                  <p>
                    <strong>Hour 12-18:</strong> Integration, debugging, and feature enhancement
                  </p>
                  <p>
                    <strong>Hour 18-24:</strong> Final testing, optimization, and submission preparation
                  </p>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
                <h3 className="text-xl font-semibold mb-3 text-purple-800 dark:text-purple-200">Team Spirit</h3>
                <p className="text-purple-700 dark:text-purple-300">
                  This achievement showcases our team's ability to work under extreme pressure, maintain code quality
                  during long hours, and deliver innovative solutions. The experience strengthened our collaborative
                  skills and pushed our technical limits, preparing us for the exciting offline finals ahead!
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Event Gallery</CardTitle>
              <CardDescription>AITM CodeFest 2025 - Team Tech_Tacklers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div>
                  <h4 className="text-lg font-semibold mb-3">Team Collaboration Sessions</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <img
                        src="/images/achievements/aitm-codefest-team1.png"
                        alt="AITM CodeFest Team Meeting 1"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Team coordination meeting during the 24-hour coding marathon - planning and strategy discussion.
                      </p>
                    </div>
                    <div>
                      <img
                        src="/images/achievements/aitm-codefest-team2.png"
                        alt="AITM CodeFest Team Meeting 2"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Mid-hackathon team sync - reviewing progress and debugging solutions together.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Qualification Results</h4>
                  <img
                    src="/images/achievements/aitm-codefest-results.png"
                    alt="AITM CodeFest 2025 Results"
                    className="w-full rounded-lg shadow-md border"
                  />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Official results showing Tech_Tacklers among the 32 shortlisted teams for AITM CodeFest 2025 Final
                    Hackathon.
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

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Brain, Users, Award, Lightbulb } from "lucide-react"
import Link from "next/link"

export default function MathWorksCommunity2024() {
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
              <Brain className="w-16 h-16 text-orange-500" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-orange-600 dark:text-orange-500">
              🧠 MathWorks Community Event - Embracing AI in Engineering
            </h1>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Calendar className="w-4 h-4 mr-2" />
              February 24, 2024
            </Badge>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Event Overview</CardTitle>
              <CardDescription>Industry, Academia, and Upskilling for Success</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">
                Participated in the MathWorks Community Event on "Embracing AI in Engineering: Industry, Academia, and
                Upskilling for Success" held at MathWorks India office in Bangalore. This event brought together
                engineering professionals, academics, and students to explore the integration of AI technologies in
                engineering workflows and career development.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-600" />
                    Key Focus Areas
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• AI integration in engineering workflows</li>
                    <li>• Industry best practices and trends</li>
                    <li>• Academic research and applications</li>
                    <li>• Professional upskilling strategies</li>
                    <li>• MathWorks tools and technologies</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Networking & Learning
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• Industry expert presentations</li>
                    <li>• Interactive workshops and demos</li>
                    <li>• Peer networking opportunities</li>
                    <li>• Career guidance sessions</li>
                    <li>• Hands-on technical discussions</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Event Organizers & Partners</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                    <li>
                      • <strong>MathWorks India</strong> - Primary Host
                    </li>
                    <li>
                      • <strong>IEEE Bangalore Section</strong> - Co-organizer
                    </li>
                    <li>
                      • <strong>IEEE Computer Society</strong> - Technical Partner
                    </li>
                  </ul>
                  <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                    <li>
                      • <strong>IEEE SPS Bangalore Chapter</strong> - Support
                    </li>
                    <li>
                      • <strong>IEEE CS Bangalore Chapter</strong> - Support
                    </li>
                    <li>• Industry professionals and academics</li>
                  </ul>
                </div>
              </div>

              <div className="bg-orange-50 dark:bg-orange-900/20 p-6 rounded-lg border border-orange-200 dark:border-orange-800">
                <h3 className="text-xl font-semibold mb-3 text-orange-800 dark:text-orange-200 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Professional Development
                </h3>
                <p className="text-orange-700 dark:text-orange-300">
                  This community event provided valuable insights into the evolving landscape of AI in engineering.
                  Interacting with MathWorks professionals and IEEE community members enhanced my understanding of
                  industry applications of AI and machine learning tools, particularly in MATLAB and Simulink
                  environments.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Event Gallery</CardTitle>
              <CardDescription>MathWorks Community Event Experience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Certificate of Participation</h4>
                    <img
                      src="/images/events/mathworks-community/mathworks-certificate.jpeg"
                      alt="MathWorks Community Event Certificate"
                      className="w-full rounded-lg shadow-md border"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Official certificate from MathWorks, IEEE, and IEEE Computer Society for active participation in
                      the AI in Engineering community event.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Event Session</h4>
                    <img
                      src="/images/events/mathworks-community/mathworks-session.png"
                      alt="MathWorks Community Event Session"
                      className="w-full rounded-lg shadow-md border"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Interactive presentation session on embracing AI in engineering at MathWorks India office.
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Community Participants</h4>
                  <img
                    src="/images/events/mathworks-community/mathworks-participants.png"
                    alt="MathWorks Community Event Participants"
                    className="w-full rounded-lg shadow-md border"
                  />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Individual participant photos showcasing the diverse community of engineers and professionals
                    attending the AI in Engineering event.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Group Photos & Team Collaboration</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <img
                        src="/images/events/mathworks-community/mathworks-group1.png"
                        alt="MathWorks Community Event Group Photo 1"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Large group photo of all participants at MathWorks India office with distinctive modern
                        architecture and lighting.
                      </p>
                    </div>
                    <div>
                      <img
                        src="/images/events/mathworks-community/mathworks-group2.png"
                        alt="MathWorks Community Event Group Photo 2"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Conference room group photo showcasing the collaborative environment and professional networking
                        atmosphere.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Team & Banner Photos</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <img
                        src="/images/events/mathworks-community/mathworks-team.png"
                        alt="MathWorks Community Event Team"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Team photo with the official "Embracing AI in Engineering" event banner at MathWorks office.
                      </p>
                    </div>
                    <div>
                      <img
                        src="/images/events/mathworks-community/mathworks-banner.png"
                        alt="MathWorks Community Event Banner"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Group photo with MathWorks Community Day banners, highlighting the collaborative learning
                        environment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

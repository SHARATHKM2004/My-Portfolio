import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Trophy, Users, Target, Lightbulb } from "lucide-react"
import Link from "next/link"

export default function SapHackfest2025() {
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
              <Trophy className="w-16 h-16 text-orange-500" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-orange-600 dark:text-orange-500">
              🎯 SAP HackFest 2025 - State Hub Qualified
            </h1>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Calendar className="w-4 h-4 mr-2" />
              May 2025
            </Badge>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Achievement Overview</CardTitle>
              <CardDescription>Regional to State Hub Qualification</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">
                Successfully qualified for the State Hub round of SAP HackFest 2025 after advancing from the regional
                round. This prestigious competition focuses on innovative solutions using SAP technologies and
                enterprise-level problem solving, bringing together the brightest minds from across Karnataka.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    Competition Highlights
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• Advanced from regional to state hub round</li>
                    <li>• Focus on SAP enterprise solutions</li>
                    <li>• Collaborative team-based challenges</li>
                    <li>• Industry mentor guidance sessions</li>
                    <li>• Real-world business problem solving</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-green-600" />
                    Team Collaboration
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• Multi-disciplinary team approach</li>
                    <li>• Intensive mentoring sessions</li>
                    <li>• Peer learning and knowledge sharing</li>
                    <li>• Professional networking opportunities</li>
                    <li>• Industry expert interactions</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-600" />
                  SAP Technologies Focus
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                    <li>• SAP Cloud Platform</li>
                    <li>• Enterprise Resource Planning</li>
                    <li>• Business Intelligence Solutions</li>
                    <li>• Data Analytics & Visualization</li>
                  </ul>
                  <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                    <li>• Process Automation</li>
                    <li>• Digital Transformation</li>
                    <li>• Supply Chain Management</li>
                    <li>• Customer Experience Solutions</li>
                  </ul>
                </div>
              </div>

              <div className="bg-orange-50 dark:bg-orange-900/20 p-6 rounded-lg border border-orange-200 dark:border-orange-800">
                <h3 className="text-xl font-semibold mb-3 text-orange-800 dark:text-orange-200">Professional Growth</h3>
                <p className="text-orange-700 dark:text-orange-300">
                  Participating in SAP HackFest 2025 provided invaluable exposure to enterprise-level technologies and
                  business solutions. The experience enhanced our understanding of how technology can drive digital
                  transformation in large organizations and improved our ability to work with industry-standard tools
                  and methodologies.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Event Gallery</CardTitle>
              <CardDescription>SAP HackFest 2025 - Team Collaboration & Learning</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div>
                  <h4 className="text-lg font-semibold mb-3">Mentoring & Team Sessions</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <div className="aspect-video">
                        <img
                          src="/images/achievements/sap-hackfest-meeting1.jpeg"
                          alt="SAP HackFest Team Mentoring Session 1"
                          className="w-full h-full object-cover rounded-lg shadow-md border"
                        />
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Intensive mentoring session with industry experts discussing project approach and SAP
                        technologies implementation.
                      </p>
                    </div>
                    <div>
                      <div className="aspect-video">
                        <img
                          src="/images/achievements/sap-hackfest-meeting2.jpeg"
                          alt="SAP HackFest Team Collaboration"
                          className="w-full h-full object-cover rounded-lg shadow-md border"
                        />
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Team collaboration session with mentor guidance on enterprise solution development and best
                        practices.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">SAP HackFest 2025 Participants</h4>
                  <img
                    src="/images/achievements/sap-hackfest-group.jpeg"
                    alt="SAP HackFest 2025 Group Photo"
                    className="w-full rounded-lg shadow-md border"
                  />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Group photo of all SAP HackFest 2025 participants at REVA University, showcasing the collaborative
                    spirit and diverse talent pool advancing to the state hub round.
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

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Radio, Users, Award, Zap } from "lucide-react"
import Link from "next/link"

export default function IeeeBharat6GSummit2024() {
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
              <Radio className="w-16 h-16 text-blue-500" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-blue-600 dark:text-blue-500">📡 IEEE BHARAT 6G SUMMIT 2024</h1>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Calendar className="w-4 h-4 mr-2" />
              August 31, 2024
            </Badge>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Summit Overview</CardTitle>
              <CardDescription>Second Edition - Future of Telecommunications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">
                Participated in the second edition of IEEE BHARAT 6G SUMMIT held at the International Institute of
                Information Technology, Bangalore. This prestigious summit brought together industry experts,
                researchers, and students to explore the future possibilities of 6G technology and its transformative
                impact on telecommunications and society.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-600" />
                    Key Focus Areas
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• 6G Vision and Possibilities</li>
                    <li>• AI in Telecommunications</li>
                    <li>• Network Build & Operations</li>
                    <li>• Generative AI Applications</li>
                    <li>• Future Network Technologies</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-green-600" />
                    Organizing Partners
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• IEEE ComSoc Bangalore Chapter</li>
                    <li>• IEEE ComSoc Spain Chapter</li>
                    <li>• IEEE SPS Bangalore Chapter</li>
                    <li>• IEEE APMTT Bangalore Jt. Chapter</li>
                    <li>• IEEE Future Networks</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Event Highlights</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                    <li>• Expert presentations on 6G technologies</li>
                    <li>• AI-driven network optimization discussions</li>
                    <li>• Industry insights from leading professionals</li>
                    <li>• Interactive technical sessions</li>
                  </ul>
                  <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                    <li>• Future network architecture exploration</li>
                    <li>• Hands-on demonstrations</li>
                    <li>• Networking with IEEE community</li>
                    <li>• Research collaboration opportunities</li>
                  </ul>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                <h3 className="text-xl font-semibold mb-3 text-blue-800 dark:text-blue-200 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Professional Development
                </h3>
                <p className="text-blue-700 dark:text-blue-300">
                  Attending the IEEE BHARAT 6G SUMMIT provided invaluable insights into the future of telecommunications
                  technology. The summit enhanced my understanding of how AI and machine learning are revolutionizing
                  network operations and the potential applications of 6G technology in various domains including IoT,
                  autonomous systems, and smart cities.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Event Gallery</CardTitle>
              <CardDescription>IEEE BHARAT 6G SUMMIT 2024 Experience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Certificate of Participation</h4>
                    <img
                      src="/images/events/ieee-6g-summit/ieee-6g-certificate.png"
                      alt="IEEE BHARAT 6G SUMMIT 2024 Certificate"
                      className="w-full rounded-lg shadow-md border"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Official certificate from IEEE ComSoc Bangalore, Spain Chapters, IEEE SPS Bangalore Chapter, and
                      IEEE APMTT Bangalore Jt. Chapter for participation in the second edition of IEEE BHARAT 6G SUMMIT.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-3">IIIT Bangalore Campus</h4>
                    <img
                      src="/images/events/ieee-6g-summit/iiit-bangalore-campus.png"
                      alt="IIIT Bangalore Campus"
                      className="w-full rounded-lg shadow-md border"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      The beautiful campus of International Institute of Information Technology, Bangalore, where the
                      IEEE BHARAT 6G SUMMIT 2024 was held.
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Summit Presentations & Sessions</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <img
                        src="/images/events/ieee-6g-summit/summit-presentation.png"
                        alt="IEEE BHARAT 6G SUMMIT Presentation"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Expert presentation on "AI in Telco: Re-imagining Network Build & Operations through (Gen) AI"
                        by Chandrapra Chidambarasathan from Infosys.
                      </p>
                    </div>
                    <div>
                      <img
                        src="/images/events/ieee-6g-summit/summit-welcome.png"
                        alt="IEEE BHARAT 6G SUMMIT Welcome"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Welcome session for the 2024 edition of IEEE BHARAT 6G SUMMIT at IIIT Bangalore, setting the
                        stage for cutting-edge discussions on 6G technology.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Event Materials & Documentation</h4>
                    <img
                      src="/images/events/ieee-6g-summit/event-materials.png"
                      alt="IEEE BHARAT 6G SUMMIT Materials"
                      className="w-full rounded-lg shadow-md border"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Event materials including certificate, summit brochure, and commemorative gift from IEEE ComSoc
                      Bangalore Chapter and Radisys as silver sponsors.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-3">6G Vision Documentation</h4>
                    <img
                      src="/images/events/ieee-6g-summit/6g-vision-document.png"
                      alt="Bharat 6G Vision Document"
                      className="w-full rounded-lg shadow-md border"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Technical documentation outlining Bharat 6G Vision possibilities, covering topics like
                      heterogeneous networks, digital twins, AI-native operations, and zero-energy networks.
                    </p>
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

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Leaf, Globe, Lightbulb } from "lucide-react"
import Link from "next/link"

export default function EcoHackBengaluru2024() {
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
              <Leaf className="w-16 h-16 text-green-500" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-green-600 dark:text-green-500">
              🌱 EcoHack Bengaluru - Sustainability Challenge
            </h1>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Calendar className="w-4 h-4 mr-2" />
              November 2024
            </Badge>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Achievement Overview</CardTitle>
              <CardDescription>Environmental & Climate Management Solutions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">
                Participated in the EcoHack Project Presentation Competition organized by ComedKares Innovation Hub in
                Bangalore. Designed an award-winning project addressing Bengaluru's critical environmental and climate
                management issues through innovative technology solutions.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-blue-600" />
                    Environmental Focus
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• Air quality monitoring system</li>
                    <li>• Urban heat island mitigation</li>
                    <li>• Waste management optimization</li>
                    <li>• Water conservation strategies</li>
                    <li>• Green space planning</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-600" />
                    Innovation & Solutions
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• IoT-based environmental sensors</li>
                    <li>• Predictive climate modeling</li>
                    <li>• Community engagement platform</li>
                    <li>• Real-time pollution alerts</li>
                    <li>• Sustainable transport solutions</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge>Python</Badge>
                  <Badge>IoT Sensors</Badge>
                  <Badge>Data Analytics</Badge>
                  <Badge>Machine Learning</Badge>
                  <Badge>React.js</Badge>
                  <Badge>APIs</Badge>
                  <Badge>Cloud Computing</Badge>
                  <Badge>GIS Mapping</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Event Gallery</CardTitle>
              <CardDescription>EcoHack Bengaluru 2024 - Project Presentation & Team Experience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-8">
                {/* Certificate */}
                <div>
                  <h4 className="text-lg font-semibold mb-3">Certificate of Participation</h4>
                  <div className="flex justify-center">
                    <div className="max-w-2xl">
                      <img
                        src="/images/achievements/ecohack-certificate.png"
                        alt="EcoHack Bengaluru Certificate"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 text-center">
                        Certificate of Participation from ComedKares Innovation Hub for actively participating in the
                        ECO-HACK event on November 23rd, 2024 in Bangalore.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Project Presentations */}
                <div>
                  <h4 className="text-lg font-semibold mb-3">Project Presentation Sessions</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <div className="aspect-video">
                        <img
                          src="/images/achievements/ecohack-presentation1.jpeg"
                          alt="EcoHack Project Presentation Session 1"
                          className="w-full h-full object-cover rounded-lg shadow-md border"
                        />
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Presenting the Green Bengaluru environmental sustainability project to judges and participants
                        at ComedKares Innovation Hub.
                      </p>
                    </div>
                    <div>
                      <div className="aspect-video">
                        <img
                          src="/images/achievements/ecohack-presentation2.jpeg"
                          alt="EcoHack Project Presentation Session 2"
                          className="w-full h-full object-cover rounded-lg shadow-md border"
                        />
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Wide view of the presentation venue showing engaged audience and professional setup at the
                        innovation hub.
                      </p>
                    </div>
                    <div>
                      <div className="aspect-video">
                        <img
                          src="/images/achievements/ecohack-presentation3.jpeg"
                          alt="EcoHack Project Presentation Session 3"
                          className="w-full h-full object-cover rounded-lg shadow-md border"
                        />
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Interactive presentation session demonstrating the technical aspects of the environmental
                        monitoring solution.
                      </p>
                    </div>
                    <div>
                      <div className="aspect-video">
                        <img
                          src="/images/achievements/ecohack-presentation4.jpeg"
                          alt="EcoHack Project Presentation Session 4"
                          className="w-full h-full object-cover rounded-lg shadow-md border"
                        />
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Final presentation moments showcasing the innovative approach to solving Bengaluru's
                        environmental challenges.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Team Photo */}
                <div>
                  <h4 className="text-lg font-semibold mb-3">Team at EcoHack Bengaluru</h4>
                  <div className="flex justify-center">
                    <div className="max-w-md">
                      <img
                        src="/images/achievements/ecohack-team-photo.jpeg"
                        alt="EcoHack Bengaluru Team Photo"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 text-center">
                        Team photo with ECO-HACK participant badges at ComedKares Innovation Hub, representing our
                        commitment to environmental sustainability.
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

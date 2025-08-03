import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Rocket, Users, Award, Satellite } from "lucide-react"
import Link from "next/link"

export default function BengaluruSpaceExpo2024() {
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
              <Rocket className="w-16 h-16 text-blue-500" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-blue-600 dark:text-blue-500">
              🚀 8th Bengaluru Space Expo 2024
            </h1>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Calendar className="w-4 h-4 mr-2" />
              September 18-20, 2024
            </Badge>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Expo Overview</CardTitle>
              <CardDescription>India's Premier Space Technology Exhibition</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">
                Participated in the 8th Bengaluru Space Expo 2024, India's premier space technology exhibition held at
                BIEC (Bangalore International Exhibition Centre), Bengaluru, Karnataka. This prestigious event brought
                together space agencies, aerospace companies, research institutions, and technology enthusiasts to
                showcase cutting-edge space technologies and innovations.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Satellite className="w-5 h-5 text-purple-600" />
                    Key Focus Areas
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• Satellite Technology & Communications</li>
                    <li>• Space Launch Vehicles & Propulsion</li>
                    <li>• Earth Observation & Remote Sensing</li>
                    <li>• Space Applications & Services</li>
                    <li>• Emerging Space Technologies</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-green-600" />
                    Participating Organizations
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• ISRO (Indian Space Research Organisation)</li>
                    <li>• NSIL (NewSpace India Limited)</li>
                    <li>• Leading aerospace companies</li>
                    <li>• International space agencies</li>
                    <li>• Technology startups & innovators</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Event Highlights</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                    <li>• Live demonstrations of space technologies</li>
                    <li>• Interactive exhibits and displays</li>
                    <li>• Technical presentations by experts</li>
                    <li>• Networking with industry professionals</li>
                  </ul>
                  <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                    <li>• ISRO mission showcases</li>
                    <li>• Satellite communication systems</li>
                    <li>• Space exploration technologies</li>
                    <li>• Future space mission insights</li>
                  </ul>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                <h3 className="text-xl font-semibold mb-3 text-blue-800 dark:text-blue-200 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Learning Experience
                </h3>
                <p className="text-blue-700 dark:text-blue-300">
                  Attending the Bengaluru Space Expo 2024 provided invaluable insights into India's space program and
                  the global space industry. The expo enhanced my understanding of satellite technologies, space
                  applications, and the role of emerging technologies in space exploration. Interacting with ISRO
                  scientists and industry experts broadened my perspective on career opportunities in the space sector.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Event Gallery</CardTitle>
              <CardDescription>Bengaluru Space Expo 2024 Experience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Registration & Event Details</h4>
                    <img
                      src="/images/events/bengaluru-space-expo/registration-badge.png"
                      alt="Bengaluru Space Expo 2024 Registration Badge"
                      className="w-full rounded-lg shadow-md border"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Official registration badge for the 8th Bengaluru Space Expo 2024, held at BIEC, Bengaluru from
                      September 18-20, 2024. Registration number: 4873.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Expo Branding & Logo</h4>
                    <img
                      src="/images/events/bengaluru-space-expo/expo-logo-banner.png"
                      alt="Bengaluru Space Expo 2024 Official Logo"
                      className="w-full rounded-lg shadow-md border"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Official logo and branding for the 8th Bengaluru Space Expo 2024, showcasing the event's focus on
                      space technology and innovation.
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Expo Inauguration</h4>
                  <img
                    src="/images/events/bengaluru-space-expo/expo-inauguration.png"
                    alt="Bengaluru Space Expo 2024 Inauguration"
                    className="w-full rounded-lg shadow-md border"
                  />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Grand inauguration ceremony of the 8th Bengaluru Space Expo 2024 with beautiful floral decorations
                    and sponsor acknowledgments, marking the beginning of India's premier space technology exhibition.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Exhibition Hall & Technology Displays</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <img
                        src="/images/events/bengaluru-space-expo/exhibition-hall-overview.png"
                        alt="Space Technology Exhibition Hall"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Main exhibition hall showcasing Indian space launch vehicles, satellite models, and advanced
                        space technology displays from ISRO and partner organizations.
                      </p>
                    </div>
                    <div>
                      <img
                        src="/images/events/bengaluru-space-expo/expo-floor-aerial.png"
                        alt="Expo Floor Aerial View"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Aerial view of the bustling expo floor with multiple pavilions from leading aerospace companies
                        including Keysight, showcasing the scale and diversity of the space technology exhibition.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Interactive Exhibits & ISRO Displays</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <img
                        src="/images/events/bengaluru-space-expo/space-exhibit-visit.png"
                        alt="Space Technology Exhibit Visit"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Exploring interactive space technology exhibits including satellite models, solar panels, and
                        space exploration equipment with detailed technical specifications.
                      </p>
                    </div>
                    <div>
                      <img
                        src="/images/events/bengaluru-space-expo/isro-display-visit.png"
                        alt="ISRO Display Visit"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Standing in front of the ISRO display pavilion, showcasing India's achievements in space
                        exploration and the organization's ongoing missions and future plans.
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

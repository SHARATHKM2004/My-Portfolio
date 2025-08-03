import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Trophy, Users, Code } from "lucide-react"
import Link from "next/link"

export default function HackHorizon2025() {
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
              <Trophy className="w-16 h-16 text-yellow-500" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-yellow-600 dark:text-yellow-500">🏆 HackHorizon-2.0 Winners</h1>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Calendar className="w-4 h-4 mr-2" />
              February 2025
            </Badge>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Achievement Overview</CardTitle>
              <CardDescription>CSA Department, REVA University</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">
                Won the prestigious HackHorizon-2.0 hackathon organized by the Computer Science and Applications
                Department at REVA University. Our team developed an innovative No-code Algorithmic Backtesting Platform
                specifically designed for early traders and beginners in the stock market, securing 2nd place in the
                competition.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Code className="w-5 h-5 text-blue-600" />
                    Project: TradeSimx
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• No-code algorithmic trading platform</li>
                    <li>• Real-time backtesting capabilities</li>
                    <li>• User-friendly interface for beginners</li>
                    <li>• Advanced technical indicators</li>
                    <li>• Paper trading simulation</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-green-600" />
                    Team & Impact
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>• Led a team of developers</li>
                    <li>• 48-hour intensive development</li>
                    <li>• Secured 2nd place in competition</li>
                    <li>• Judges praised innovation and execution</li>
                    <li>• Potential for real-world deployment</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge>JavaScript</Badge>
                  <Badge>Python</Badge>
                  <Badge>Flask</Badge>
                  <Badge>Chart.js</Badge>
                  <Badge>Node.js</Badge>
                  <Badge>Binance API</Badge>
                  <Badge>Yahoo Finance</Badge>
                  <Badge>HTML/CSS</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Achievement Gallery</CardTitle>
              <CardDescription>HackHorizon-2.0 Moments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-8">
                {/* Certificates and Awards */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Official Certificate</h4>
                    <img
                      src="/images/achievements/hackhorizon-certificate.png"
                      alt="HackHorizon 2.0 Certificate"
                      className="w-full rounded-lg shadow-md border"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Certificate of Achievement for securing 2nd place in HACK HORIZON 2.0 Inter school Hackathon
                      Competition.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-3">Award Ceremony</h4>
                    <img
                      src="/images/achievements/hackhorizon-team.png"
                      alt="HackHorizon 2.0 Team Photo"
                      className="w-full rounded-lg shadow-md border"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Team photo during the award ceremony at REVA University with faculty and fellow participants.
                    </p>
                  </div>
                </div>

                {/* Development Process */}
                <div>
                  <h4 className="text-lg font-semibold mb-3">Development in Action</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <img
                        src="/images/achievements/hackhorizon-working1.png"
                        alt="HackHorizon 2.0 Individual Development"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Focused development session working on the TradeSimx platform during the 48-hour hackathon at
                        REVA University.
                      </p>
                    </div>
                    <div>
                      <img
                        src="/images/achievements/hackhorizon-working2.png"
                        alt="HackHorizon 2.0 Team Development"
                        className="w-full rounded-lg shadow-md border"
                      />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Full team collaboration during HackHorizon-2.0 development phase in the School of Computer
                        Science & Applications auditorium at REVA University.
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

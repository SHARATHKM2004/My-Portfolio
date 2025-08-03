import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function ComputerNetworks() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-gray-800 dark:text-gray-100">
      <div className="container mx-auto px-4 py-8">
        <Button variant="outline" asChild className="mb-6">
          <Link href="/#experience" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </Button>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Certificate Display */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">Certificate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <img
                  src="/images/certificates/computer-networks-nptel.jpg"
                  alt="Computer Networks And Internet Protocol Certificate"
                  className="w-full max-w-3xl rounded-lg shadow-lg border"
                />
              </div>
            </CardContent>
          </Card>

          {/* Course Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">Course Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Course Information</h3>
                  <ul className="space-y-2">
                    <li>
                      <strong>Course:</strong> Computer Networks And Internet Protocol
                    </li>
                    <li>
                      <strong>Institution:</strong> NPTEL (IIT Kharagpur)
                    </li>
                    <li>
                      <strong>Duration:</strong> 12 weeks
                    </li>
                    <li>
                      <strong>Period:</strong> Jan-Apr 2025
                    </li>
                    <li>
                      <strong>Certificate Type:</strong> Elite
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Performance</h3>
                  <ul className="space-y-2">
                    <li>
                      <strong>Consolidated Score:</strong> 61%
                    </li>
                    <li>
                      <strong>Online Assignments:</strong> 24.53/25
                    </li>
                    <li>
                      <strong>Proctored Exam:</strong> 36/75
                    </li>
                    <li>
                      <strong>Total Certified:</strong> 6290 candidates
                    </li>
                    <li>
                      <strong>Roll No:</strong> NPTEL25CS15S1142203883
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Course Content</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-1">
                    <li>• OSI & TCP/IP Protocol Stack</li>
                    <li>• Network Layer Protocols</li>
                    <li>• Routing Algorithms</li>
                    <li>• Transport Layer (TCP/UDP)</li>
                  </ul>
                  <ul className="space-y-1">
                    <li>• Application Layer Protocols</li>
                    <li>• Network Security Fundamentals</li>
                    <li>• Quality of Service (QoS)</li>
                    <li>• Network Performance Analysis</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

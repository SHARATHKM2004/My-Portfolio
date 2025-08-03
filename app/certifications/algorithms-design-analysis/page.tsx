import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AlgorithmsDesignAnalysis() {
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
                  src="/images/certificates/algorithms-design-nptel.jpg"
                  alt="Fundamental Algorithms Design and Analysis Certificate"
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
                      <strong>Course:</strong> Fundamental Algorithms: Design and Analysis
                    </li>
                    <li>
                      <strong>Institution:</strong> NPTEL (IIT Kharagpur)
                    </li>
                    <li>
                      <strong>Duration:</strong> 4 weeks
                    </li>
                    <li>
                      <strong>Period:</strong> Jan-Feb 2025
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
                      <strong>Consolidated Score:</strong> 70%
                    </li>
                    <li>
                      <strong>Online Assignments:</strong> 21.67/25
                    </li>
                    <li>
                      <strong>Proctored Exam:</strong> 48/75
                    </li>
                    <li>
                      <strong>Total Certified:</strong> 730 candidates
                    </li>
                    <li>
                      <strong>Roll No:</strong> NPTEL25CS33S336405631
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Course Content</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-1">
                    <li>• Algorithm Design Paradigms</li>
                    <li>• Time and Space Complexity Analysis</li>
                    <li>• Divide and Conquer Algorithms</li>
                    <li>• Dynamic Programming</li>
                  </ul>
                  <ul className="space-y-1">
                    <li>• Greedy Algorithms</li>
                    <li>• Graph Algorithms</li>
                    <li>• Sorting and Searching</li>
                    <li>• Advanced Data Structures</li>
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

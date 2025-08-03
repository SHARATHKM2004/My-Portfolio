import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function SQLInjectionCybersecurity() {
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
                  src="/images/certificates/sql-injection-udemy.jpg"
                  alt="SQL Injection Cyber Security Course Certificate"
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
                      <strong>Course:</strong> SQL Injection Cyber Security Course
                    </li>
                    <li>
                      <strong>Platform:</strong> Udemy
                    </li>
                    <li>
                      <strong>Instructor:</strong> Learn Pro
                    </li>
                    <li>
                      <strong>Completion Date:</strong> Nov 21, 2023
                    </li>
                    <li>
                      <strong>Duration:</strong> 32 total minutes
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Certificate Details</h3>
                  <ul className="space-y-2">
                    <li>
                      <strong>Certificate No:</strong> UC-6bb5cfbc-46ab-46c3-adb8-353ccbf5445a
                    </li>
                    <li>
                      <strong>Reference Number:</strong> 0004
                    </li>
                    <li>
                      <strong>Verification URL:</strong> ude.my/UC-6bb5cfbc-46ab-46c3-adb8-353ccbf5445a
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Course Content</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-1">
                    <li>• SQL Injection Attack Types</li>
                    <li>• Vulnerability Assessment</li>
                    <li>• Input Validation Techniques</li>
                    <li>• Parameterized Queries</li>
                  </ul>
                  <ul className="space-y-1">
                    <li>• Secure Coding Practices</li>
                    <li>• Database Security Hardening</li>
                    <li>• Web Application Firewalls</li>
                    <li>• Penetration Testing Basics</li>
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

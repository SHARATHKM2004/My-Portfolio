import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Award, Star, BookOpen } from "lucide-react"
import Link from "next/link"

export default function StateRank2022() {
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
              <Award className="w-16 h-16 text-purple-500" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-purple-600 dark:text-purple-500">
              🏅 State 6th Rank – II PUC Examination
            </h1>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Calendar className="w-4 h-4 mr-2" />
              April 2022
            </Badge>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Academic Excellence</CardTitle>
              <CardDescription>Karnataka State Board Examination</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg leading-relaxed">
                Secured 6th rank in Karnataka state and topped Chitradurga district in the II PUC Board Examinations
                with an outstanding percentage of 98.6%. This achievement represents years of dedicated study and
                academic excellence in the Pre-University Course (PCMB stream).
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-600" />
                    Academic Performance
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>
                      • <strong>State Rank:</strong> 6th in Karnataka
                    </li>
                    <li>
                      • <strong>District Rank:</strong> 1st in Chitradurga
                    </li>
                    <li>
                      • <strong>Percentage:</strong> 98.6%
                    </li>
                    <li>
                      • <strong>Stream:</strong> PCMB (Physics, Chemistry, Mathematics, Biology)
                    </li>
                    <li>
                      • <strong>Institution:</strong> DVS PU College, Bharamasagara
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                    Subject Excellence
                  </h3>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li>
                      • <strong>Physics:</strong> Advanced concepts and problem-solving
                    </li>
                    <li>
                      • <strong>Chemistry:</strong> Organic and inorganic chemistry mastery
                    </li>
                    <li>
                      • <strong>Mathematics:</strong> Calculus and analytical geometry
                    </li>
                    <li>
                      • <strong>Biology:</strong> Comprehensive understanding of life sciences
                    </li>
                    <li>
                      • <strong>Languages:</strong> Excellent communication skills
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Recognition & Awards</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">State Level</Badge>
                    <span>6th Rank among 6+ lakh students in Karnataka</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">District Level</Badge>
                    <span>District Topper in Chitradurga</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">College Level</Badge>
                    <span>College Topper at DVS PU College</span>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
                <h3 className="text-xl font-semibold mb-3 text-purple-800 dark:text-purple-200">
                  Foundation for Success
                </h3>
                <p className="text-purple-700 dark:text-purple-300">
                  This academic achievement laid a strong foundation for my journey in Computer Science and Engineering.
                  The analytical thinking developed through mathematics and sciences, combined with the discipline
                  required for such performance, has been instrumental in my success in programming and technology.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Media Coverage</CardTitle>
              <CardDescription>Recognition in Local Media</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <div className="max-w-2xl">
                  <h4 className="text-lg font-semibold mb-3 text-center">Newspaper Article</h4>
                  <img
                    src="/images/achievements/state-rank-newspaper.jpg"
                    alt="State Rank Newspaper Article"
                    className="w-full rounded-lg shadow-md border"
                  />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 text-center">
                    Local newspaper coverage highlighting the academic achievement of securing 6th rank in Karnataka
                    state and topping Chitradurga district in II PUC examinations.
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

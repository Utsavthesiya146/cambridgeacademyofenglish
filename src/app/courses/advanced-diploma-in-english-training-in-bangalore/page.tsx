import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CATEGORY_THEME } from '@/data/site';

export default function AdvancedDiplomaPage() {
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="Advanced Diploma Programs"
        highlight="in English"
        crumbs={[{ label: "Courses", href: "/courses" }, { label: "Advanced Diploma Programs in English" }]}
        theme={CATEGORY_THEME["foreign-nationals"]}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <section className="lg:w-2/3">
            <div className="rich-text text-gray-700">
              <div className="mb-6">
                <Image
                  src="/images/courses/legacy-advanced-diploma.jpg"
                  alt="advanced English speaking course online in Saudi Arabia, diploma in English language in Saudi Arabia, English diploma, online English language course in Bangalore, India, Advanced English classes, Advanced English courses in bangalore"
                  width={600}
                  height={432}
                  className="w-full h-auto object-cover rounded-lg"
                />
              </div>

              <h2 className="text-2xl font-semibold mt-8 mb-4">Advanced Diploma in English Language Teaching:</h2>
              <p className="mb-4 text-base">
                <strong>MODEL -</strong> Master Diploma in the English Language is one of the Best trending Courses for International Students to enhance their English Language as the primary language for Academic or Career.
              </p>

              <p className="mb-4 text-base">
                <strong>Advanced Diploma in the English Language</strong> program prepares students with essential and language skills required for a successful transition in the future by providing authentic, Subject-Specific Vocabulary, Grammar, Speaking, Reading, Writing, Reading, and tasks and experiences that students are likely to encounter in the mainstream classroom.<br />
                Starters to advanced-level skills in reading. writing, speaking, information literacy, research, critical thinking, and computer skills. You are required to complete tasks modeled on those found in an undergraduate and postgraduate program.
              </p>

              <h2 className="text-2xl font-semibold mt-8 mb-4">Online English language Course in Bangalore</h2>
              <p className="mb-4 text-base">
                The teacher will then compose a Personal Study Plan with you to fulfill your objectives by getting the most effective use of your lesson time. Outside of lessons, you will have the possibility to practice what you have learned. Your Advanced Diploma in the English Language | <Link href="/courses/online-communicative-english-course-academic" className="text-red-600 hover:underline">Advanced English courses Bangalore</Link>, India progress is monitored from day one and you receive regular feedback throughout your course. For Al A2 B1 B2 classes will be conducted by Indian Faculty with British Accent and TKT certificated and for Cl C2 level classes will also be conducted by USA/UK based Faculty on summer.
              </p>

              <h2 className="text-2xl font-semibold mt-8 mb-4">Diploma in English Language Teaching</h2>
              <p className="mb-4 text-base">
                Assignments For Advanced English classes - During this Course 2 educational Trip is organized and assignment reports should be submitted by the students.
              </p>

              <div className="mb-6">
                 <Image
                  src="/images/courses/legacy-master-diploma.jpg"
                  alt="Diploma in English Language Teaching, online diploma courses in english language, diploma in english language teaching online, diploma in english language in india"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover rounded-lg"
                />
              </div>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-2 text-left font-bold">Grade</th>
                      <th className="border border-gray-300 px-4 py-2 text-left font-bold">Percentage</th>
                      <th className="border border-gray-300 px-4 py-2 text-left font-bold">Grade Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">A+</td>
                      <td className="border border-gray-300 px-4 py-2">90%-100%</td>
                      <td className="border border-gray-300 px-4 py-2">Excellent</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">A</td>
                      <td className="border border-gray-300 px-4 py-2">80%-89%</td>
                      <td className="border border-gray-300 px-4 py-2">Very Good</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">B</td>
                      <td className="border border-gray-300 px-4 py-2">70%-79%</td>
                      <td className="border border-gray-300 px-4 py-2">Good</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">C</td>
                      <td className="border border-gray-300 px-4 py-2">60%-69%</td>
                      <td className="border border-gray-300 px-4 py-2">Fair</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">D</td>
                      <td className="border border-gray-300 px-4 py-2">50%-59%</td>
                      <td className="border border-gray-300 px-4 py-2">Satisfactory</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">F</td>
                      <td className="border border-gray-300 px-4 py-2">0%-49%</td>
                      <td className="border border-gray-300 px-4 py-2">Poor</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mb-4 text-base">
                <strong>Reminder:</strong> Candidate receiving a Grade of "F" in the student course will not be eligible for the program's institutional recommendation for licensing.
              </p>

              <p className="mb-4 text-base">
                This certificate can be validated by scanning the barcode or you can also visit<br />
                <Link href="/" className="text-red-600 hover:underline">http://cambridgeacademyofenglish.com/</Link>
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-4">Course Module:</h3>
              <ul className="list-disc pl-6 mb-6 space-y-2 text-base">
                <li>MODULE-1 (pre-basic- Basic)</li>
                <li>MODULE-2 (Elementary)</li>
                <li>MODULE-3 (Lower Intermediate - Intermediate)</li>
                <li>MODULE-4 (Upper-intermediate - Advanced)</li>
              </ul>
            </div>
          </section>

          <div className="lg:w-1/3">
            <section className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Course Details</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="font-semibold w-32">Mode Of Class:</span>
                  <span>Online / Offline</span>
                </li>
                <li className="flex items-start">
                  <span className="font-semibold w-32">Classroom Ratio:</span>
                  <span>-</span>
                </li>
                <li className="flex items-start">
                  <span className="font-semibold w-32">Duration:</span>
                  <span>-</span>
                </li>
                <li className="flex items-start">
                  <span className="font-semibold w-32">Hours Per week:</span>
                  <span>-</span>
                </li>
                <li className="flex items-start">
                  <span className="font-semibold w-32">Start Date:</span>
                  <span>-</span>
                </li>
              </ul>

              <div className="mt-8">
                <h4 className="font-bold text-gray-800 mb-3">English Level</h4>
                <div className="flex flex-wrap gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((level) => (
                    <span 
                      key={level} 
                      className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-semibold
                        ${level >= 5 && level <= 8 ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-600'}`}
                    >
                      {level}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section className="bg-red-50 p-6 rounded-lg border border-red-100">
              <h3 className="text-xl font-bold text-red-800 mb-4">Book this Course</h3>
              <form action="/contact" method="GET" className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Choose the mode of Class</label>
                  <select className="w-full border border-gray-300 p-2 rounded focus:ring-red-500 focus:border-red-500">
                    <option value="online">Online</option>
                    <option value="offline">Offline</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">When would you like to start</label>
                  <input type="date" className="w-full border border-gray-300 p-2 rounded focus:ring-red-500 focus:border-red-500" />
                </div>
                <div className="pt-4">
                  <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded transition duration-300">
                    Proceed With Payment
                  </button>
                </div>
                <div className="text-center mt-2">
                  <Link href="/contact" className="text-blue-600 hover:underline font-medium">
                    Contact Us
                  </Link>
                </div>
              </form>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}



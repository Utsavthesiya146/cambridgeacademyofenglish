import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CATEGORY_THEME } from '@/data/site';

export default function TKTTrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="TKT training"
        highlight="in Bangalore"
        crumbs={[{ label: "Courses", href: "/courses" }, { label: "TKT training in Bangalore" }]}
        theme={CATEGORY_THEME["teacher-training"]}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <section className="lg:w-2/3">
            <div className="rich-text text-gray-700">
              <div className="mb-6">
                <Image
                  src="/images/courses/legacy-tkt.jpg"
                  alt="Teaching Knowledge Test, Teachers Qualification, English language teaching knowledge certificate, TKT training in Bangalore"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover rounded-lg"
                />
              </div>

              <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                TKT Training in Bangalore | Teacher's Knowledge Test Academy in Bangalore:
              </h2>

              <p className="mb-4 text-base">
                <strong>TKT Training in Bangalore</strong> is a collection of modular teaching qualifications which examine your knowledge in specific areas of English language teaching. It will assist you to increase your self-confidence and is a cost-effective way to obtain an internationally recognized qualification. <strong>TKT Training in Bangalore</strong> is ideal for people who require to demonstrate their teaching knowledge with a globally accepted certificate.
              </p>

              <p className="mb-4 text-base">
                You can take as many modules as you demand, over any period. You get a Cambridge English certificate for every module you complete.
              </p>

              <ul className="list-disc pl-6 mb-4 space-y-2 text-base">
                <li>TKT &ndash; an overview</li>
              </ul>

              <p className="mb-4 text-base">
                TKT is divided into separate modules. Applicants can take them all, or choose the modules that meet their needs. A certificate is accepted for each module completed.
              </p>

              <p className="mb-4 text-base">
                The core modules are composed to implement a foundation in the principles and practice of English language teaching:
              </p>

              <ul className="list-disc pl-6 mb-6 space-y-2 text-base">
                <li>TKT: Module 1 &ndash; Language and background to language training and teaching</li>
                <li>TKT: Module 2 &ndash; Lesson planning and management of sources for language teaching</li>
                <li>TKT: Module 3 &ndash; Maintaining the teaching and training method. Teaching knowledge is evaluated using objective-format tests, which are simple to administer and to take. There are further professional modules, which can be taken separately or added to the core modules:</li>
                <li>TKT: CLIL (Content and Language Integrated Learning)</li>
                <li>TKT: Young Learners (YL).</li>
              </ul>

              <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">
                Who is TKT | Teacher's Knowledge Test Academy in Bangalore for?
              </h2>

              <ul className="list-disc pl-6 mb-6 space-y-2 text-base">
                <li>New and experienced teachers</li>
                <li>Prescribed for teachers with an English level of B1 or above</li>
                <li>Teachers who train primary, secondary or adult learners</li>
                <li>Teachers who want to establish their teaching knowledge</li>
                <li>Teachers who need a globally recognized certificate</li>
              </ul>

              <p className="mb-4 text-base font-semibold">About the test</p>

              <p className="mb-4 text-base">
                <strong>Teacher's Knowledge Test Academies in Bangalore</strong> are considered a series of multiple-choice tests. Five modules can be taken in any order or combination:
              </p>

              <p className="mb-2 text-base font-semibold">Core modules:</p>
              
              <ul className="list-disc pl-6 mb-2 space-y-1 text-base">
                <li>Module 1</li>
              </ul>
              <p className="mb-2 text-base pl-6">Background to language learning and teaching</p>

              <ul className="list-disc pl-6 mb-2 space-y-1 text-base">
                <li>Module 2</li>
              </ul>
              <p className="mb-2 text-base pl-6">Lesson planning and use of support for language teaching</p>

              <ul className="list-disc pl-6 mb-2 space-y-1 text-base">
                <li>Module 3</li>
              </ul>
              <p className="mb-6 text-base pl-6">Managing the teaching and learning process</p>

              <p className="mb-2 text-base font-semibold">Specialist modules:</p>

              <ul className="list-disc pl-6 mb-2 space-y-1 text-base">
                <li>TKT: CLIL</li>
              </ul>
              <p className="mb-2 text-base pl-6">Content and Language Integrated Learning</p>

              <ul className="list-disc pl-6 mb-2 space-y-1 text-base">
                <li>TKT: YL</li>
              </ul>
              <p className="mb-6 text-base pl-6">Young Learners</p>

              <h3 className="text-xl font-semibold mt-6 mb-4 text-gray-800">Core modules:</h3>

              <p className="mb-4 text-base">
                A test of knowledge about the laws and practice of English language teaching.
              </p>

              <ul className="list-disc pl-6 mb-4 space-y-4 text-base">
                <li>Module 1 &ndash; Background to language learning plus teaching. This module tests applicants&rsquo; knowledge of words and concepts common in English language teaching. It also concentrates on the factors underpinning the learning of English and knowledge of the range and functions of the choices teachers have at their disposal to cater to these learning factors.</li>
                <li>Module 2 &ndash; Lesson planning and use of support for language teaching. This module concentrates on what teachers consider and do while planning their teaching. It also explores the linguistic and methodological reference resources that are available to guide teachers in their lesson planning.</li>
                <li>Module 3 &ndash; Maintaining the teaching and learning process, This module tests teachers&rsquo; knowledge of what happens in the classroom in terms of the language used by the teacher or learners, the roles the teacher can fulfill, and how the teacher can manage and exploit classroom events and interactions.</li>
              </ul>

              <p className="mb-6 text-base">TKT &ndash; About the test modules</p>

              <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">What does Module 1 test?</h2>
              <p className="mb-2 text-base">This module tests your knowledge of:</p>
              <ul className="list-disc pl-6 mb-6 space-y-2 text-base">
                <li>Terms and concepts of English language teaching.</li>
                <li>Factors underpinning the learning of English.</li>
              </ul>

              <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">What does Module 2 test?</h2>
              <p className="mb-2 text-base">This module tests your knowledge of:</p>
              <ul className="list-disc pl-6 mb-6 space-y-2 text-base">
                <li>The knowledge and skills you require to plan lessons.</li>
                <li>The types of assessment and resources that can manage your lesson planning.</li>
              </ul>

              <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">What does Module 3 test?</h2>
              <p className="mb-2 text-base">This module tests your knowledge of:</p>
              <ul className="list-disc pl-6 mb-6 space-y-2 text-base">
                <li>Teachers&rsquo; and learners&rsquo; language.</li>
                <li>Classroom management.</li>
              </ul>

              <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">What does the CLIL module test?</h2>
              <p className="mb-2 text-base">This module tests your knowledge of:</p>
              <ul className="list-disc pl-6 mb-6 space-y-2 text-base">
                <li>The learning, thinking, and language skills that students acquire in different areas of the curriculum</li>
                <li>Lesson planning, the activities, and resources required to support a Content and Language Integrated Learning (CLIL) approach.</li>
                <li>Lesson delivery and assessment in CLIL contexts.</li>
              </ul>

              <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">What does the Young Learners module test?</h2>
              <p className="mb-2 text-base">This module tests your knowledge of:</p>
              <ul className="list-disc pl-6 mb-6 space-y-2 text-base">
                <li>Learning and development in young learners.</li>
                <li>The tactics and skills required to teach young learners aged 6&ndash;12 years.</li>
                <li>Lesson planning, the activities, and resources required to support young learners.</li>
                <li>Education delivery and assessment in young learner contexts.</li>
                <li>Specialist modules:</li>
                <li>An intro to specialist areas of English language teaching.</li>
              </ul>
              
              <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">TKT: CLIL </h2>
              <p className="mb-6 text-base">
                This module tests knowledge of the intentions and rationale of a CLIL approach. It includes the planning, teaching, and assessment of CLIL. It also concentrates on teachers&rsquo; awareness of learning demands and support strategies for learners in CLIL programs.
              </p>

              <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">TKT: YL</h2>
              <p className="mb-6 text-base">
                YL is an exam for teachers and classroom assistants who need to teach English to young learners. It tests knowledge of concepts compared to young learner learning and development, and knowledge of young learners from a teaching perspective, including the planning, teaching, and assessment of young learners&rsquo; work.
              </p>

              <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-800">What can successful candidates do with the Teachers' Knowledge Test Academy in Bangalore |TKT?</h2>
              <p className="mb-4 text-base">
                TKT increases teachers&rsquo; self-confidence and allows them to grow to other Cambridge English Teaching Qualifications.
              </p>
              <p className="mb-4 text-base">
                TKT is recognized as an English language teaching qualification by various organizations and institutions around the world.
              </p>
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



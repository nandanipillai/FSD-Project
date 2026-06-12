import Layout from '../components/Layout';
import { IMAGES } from '../assets/images/images';
import { MdSchool, MdStar, MdGroups, MdScience, MdSportsBasketball, MdLibraryBooks } from 'react-icons/md';

const facilities = [
  { icon: MdScience, title: 'Science Labs', desc: 'State-of-the-art Physics, Chemistry, and Biology laboratories equipped with modern instruments.' },
  { icon: MdLibraryBooks, title: 'Digital Library', desc: 'A vast collection of 10,000+ books and digital resources for academic excellence.' },
  { icon: MdSportsBasketball, title: 'Sports Complex', desc: 'World-class sports facilities including cricket ground, basketball court, and swimming pool.' },
  { icon: MdGroups, title: 'Smart Classrooms', desc: 'Technology-enabled classrooms with projectors, interactive whiteboards, and Wi-Fi connectivity.' },
];

const stats = [
  { num: '500+', label: 'Students Enrolled' },
  { num: '50+', label: 'Expert Teachers' },
  { num: '95%', label: 'Pass Rate' },
  { num: '10+', label: 'Years of Excellence' },
];

const team = [
  { name: 'Dr. Ramesh Chandra', role: 'Principal', img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200&q=80' },
  { name: 'Mrs. Sunita Rao', role: 'Vice Principal', img: 'https://images.unsplash.com/photo-1494790108755-2616b612b830?w=200&q=80' },
  { name: 'Mr. Anil Kapoor', role: 'Academic Director', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80' },
];

export default function About() {
  return (
    <Layout title="About School">
      <div className="space-y-8">
        <div className="relative rounded-2xl overflow-hidden h-72 shadow-lg">
          <img src={IMAGES.aboutHero} alt="School Building" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 to-transparent flex items-center">
            <div className="p-10 text-white max-w-xl">
              <div className="flex items-center gap-3 mb-3">
                <MdSchool className="text-3xl text-indigo-300" />
                <span className="text-indigo-300 font-semibold uppercase tracking-widest text-sm">Est. 2014</span>
              </div>
              <h1 className="text-4xl font-bold mb-3">EduManage Public School</h1>
              <p className="text-indigo-200 text-lg">Nurturing minds, building futures, shaping leaders.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ num, label }) => (
            <div key={label} className="card text-center hover:shadow-md transition-shadow">
              <div className="text-3xl font-bold text-indigo-600 mb-1">{num}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                <MdStar className="text-indigo-600 text-xl" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Our Mission</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To provide quality education that empowers students with knowledge, skills, and values to become responsible citizens and lifelong learners. We are committed to fostering an environment of academic excellence, innovation, and character building.
            </p>
          </div>
          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <MdSchool className="text-purple-600 text-xl" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Our Vision</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To be recognized as a center of excellence in education, producing graduates who are academically accomplished, technologically proficient, ethically grounded, and globally competitive — ready to make meaningful contributions to society.
            </p>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Our Facilities</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {facilities.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="text-indigo-600 text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">{title}</h3>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100">
            <img src={IMAGES.classroom} alt="Classroom" className="w-full h-48 object-cover" />
            <div className="p-4 bg-white">
              <h3 className="font-semibold text-gray-800">Modern Classrooms</h3>
              <p className="text-sm text-gray-500 mt-1">Smart boards and digital learning tools</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100">
            <img src={IMAGES.students} alt="Students" className="w-full h-48 object-cover" />
            <div className="p-4 bg-white">
              <h3 className="font-semibold text-gray-800">Vibrant Student Life</h3>
              <p className="text-sm text-gray-500 mt-1">Co-curricular activities and clubs</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Leadership Team</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map(({ name, role, img }) => (
              <div key={name} className="text-center">
                <img src={img} alt={name} className="w-24 h-24 rounded-full mx-auto mb-3 object-cover border-4 border-indigo-100 shadow" />
                <h3 className="font-semibold text-gray-800">{name}</h3>
                <p className="text-sm text-indigo-600">{role}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-8 text-white text-center shadow-lg">
          <h2 className="text-2xl font-bold mb-3">Join Our School Community</h2>
          <p className="text-indigo-200 max-w-xl mx-auto mb-6">
            Be part of an institution that has been shaping young minds for over a decade. Together we build a brighter future.
          </p>
          <div className="flex justify-center gap-8">
            <div><div className="text-2xl font-bold">📞</div><div className="text-sm text-indigo-200 mt-1">+91 98765 43210</div></div>
            <div><div className="text-2xl font-bold">✉️</div><div className="text-sm text-indigo-200 mt-1">info@edumanage.edu</div></div>
            <div><div className="text-2xl font-bold">📍</div><div className="text-sm text-indigo-200 mt-1">New Delhi, India</div></div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

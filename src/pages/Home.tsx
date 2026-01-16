import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="min-h-[80vh] flex flex-col justify-center items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-blue-600 text-transparent bg-clip-text">
            Hi, I'm [Your Name]
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            A passionate full-stack developer crafting beautiful and functional web experiences
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/projects"
              className="btn btn-primary px-8 py-3"
            >
              View My Work
            </Link>
            <Link
              to="/contact"
              className="btn bg-gray-100 hover:bg-gray-200 text-gray-800 px-8 py-3"
            >
              Get in Touch
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Project cards will go here */}
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 bg-gray-50 -mx-4 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">My Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Skill items will go here */}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">Let's Work Together</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          I'm always interested in hearing about new projects and opportunities.
        </p>
        <Link
          to="/contact"
          className="btn btn-primary px-8 py-3"
        >
          Contact Me
        </Link>
      </section>
    </div>
  );
};

export default Home;

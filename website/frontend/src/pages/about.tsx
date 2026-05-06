import React from 'react';
import Layout from '@theme/Layout';
import styles from './about.module.css';

function About() {
  return (
    <Layout
      title="About"
      description="Learn about the book and the author">

      <div className={styles.aboutContainer}>
        {/* About the Book Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h1>📚 About the Book</h1>
          </div>
          <div className={styles.content}>
            <p className={styles.intro}>
              <strong>Embodied Intelligence: A Comprehensive Guide to Physical AI and Humanoid Robotics</strong> is an open-source technical guidebook designed to teach the fundamentals and advanced concepts of Physical AI and Robotics.
            </p>

            <h2>🎯 What You'll Learn</h2>
            <div className={styles.features}>
              <div className={styles.feature}>
                <span className={styles.icon}>🤖</span>
                <div>
                  <h3>ROS 2 Fundamentals</h3>
                  <p>Master robotic control systems, nodes, topics, and services</p>
                </div>
              </div>
              <div className={styles.feature}>
                <span className={styles.icon}>🌍</span>
                <div>
                  <h3>Physics Simulation</h3>
                  <p>Learn Gazebo, Unity, and NVIDIA Isaac Sim for realistic robot simulation</p>
                </div>
              </div>
              <div className={styles.feature}>
                <span className={styles.icon}>🧠</span>
                <div>
                  <h3>AI Integration</h3>
                  <p>Integrate LLMs, vision models, and cognitive architectures with robots</p>
                </div>
              </div>
              <div className={styles.feature}>
                <span className={styles.icon}>🔄</span>
                <div>
                  <h3>Sim-to-Real Transfer</h3>
                  <p>Deploy trained models from simulation to physical robots</p>
                </div>
              </div>
            </div>

            <h2>📖 Book Structure</h2>
            <p>This comprehensive guide contains <strong>14 chapters</strong> covering:</p>
            <ul className={styles.chapterList}>
              <li>Introduction to Embodied Intelligence</li>
              <li>Hardware Stack & Components</li>
              <li>ROS 2 & Robot Control</li>
              <li>Kinematics & Motion Planning</li>
              <li>Simulation Environments</li>
              <li>Perception & Navigation Systems</li>
              <li>Language Interfaces & Cognitive AI</li>
              <li>Real-world Deployment Strategies</li>
            </ul>

            <h2>🎓 Who Is This For?</h2>
            <ul className={styles.audienceList}>
              <li>🎯 AI/Robotics students and researchers</li>
              <li>🎯 Developers transitioning to Physical AI</li>
              <li>🎯 Robotics enthusiasts and hobbyists</li>
              <li>🎯 Engineers working on embodied intelligence</li>
            </ul>

            <h2>🛠️ Technologies Covered</h2>
            <div className={styles.techStack}>
              <span className={styles.tech}>ROS 2</span>
              <span className={styles.tech}>Gazebo</span>
              <span className={styles.tech}>Unity</span>
              <span className={styles.tech}>NVIDIA Isaac Sim</span>
              <span className={styles.tech}>Python</span>
              <span className={styles.tech}>Computer Vision</span>
              <span className={styles.tech}>LLMs</span>
              <span className={styles.tech}>Humanoid Robotics</span>
            </div>
          </div>
        </section>

        {/* About the Author Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h1>👩‍💻 About the Author</h1>
          </div>
          <div className={styles.content}>
            <div className={styles.authorCard}>
              <div className={styles.authorIcon}>👩‍🎓</div>
              <div className={styles.authorInfo}>
                <h2>Farida Bano</h2>
                <p className={styles.authorTitle}>AI & Robotics Enthusiast</p>
              </div>
            </div>

            <p className={styles.authorBio}>
              Farida Bano is passionate about making Physical AI and Robotics education accessible to everyone.
              This book represents a comprehensive effort to bridge the gap between theoretical AI concepts
              and practical robotic applications.
            </p>

            <h3>🎯 Mission</h3>
            <p>
              To create an open-source educational resource that empowers learners worldwide to understand
              and build intelligent robotic systems. By combining AI-assisted tools like Claude Code with
              modern documentation frameworks, this project demonstrates how technology can democratize
              complex technical education.
            </p>

            <h3>🚀 Project Goals</h3>
            <ul className={styles.goalsList}>
              <li>Provide comprehensive, accessible robotics education</li>
              <li>Bridge the gap between simulation and real-world robotics</li>
              <li>Integrate AI assistance into the learning experience</li>
              <li>Build a community around Physical AI and embodied intelligence</li>
            </ul>

            <h3>🔗 Connect</h3>
            <div className={styles.socialLinks}>
              <a href="https://github.com/farida-bano/ammijee" className={styles.socialLink}>
                <span>🔗</span> GitHub Repository
              </a>
              <a href="https://huggingface.co/spaces/Fareeda159/farida-bot" className={styles.socialLink}>
                <span>🤖</span> Farida Bot (AI Assistant)
              </a>
            </div>

            <div className={styles.acknowledgment}>
              <h3>🙏 Acknowledgments</h3>
              <p>
                This book was created using AI-assisted tools including <strong>Claude Code</strong>,
                deployed on <strong>Vercel</strong> and <strong>Hugging Face</strong>, and built with
                <strong> Docusaurus</strong>. Special thanks to the open-source community for making
                these powerful tools accessible.
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default About;

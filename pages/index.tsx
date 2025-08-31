
import React, { useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';

const HomePage = () => {

  useEffect(() => {
    const sections = document.querySelectorAll('.fade-in-section');
    if (sections.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    sections.forEach(section => {
      (section as HTMLElement).style.animationPlayState = 'paused';
      observer.observe(section);
    });

    return () => {
      sections.forEach(section => {
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, []);

  return (
    <Layout>
      <Head>
        <title>LoopWar.dev - The Future of AI-Powered Coding Education</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="LoopWar is an online AI learning platform that helps students learn coding in all languages and build software skills in a fun and personalized way." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;800&display=swap" rel="stylesheet" />
      </Head>

      {/* Hero Section */}
      <section className="hero fade-in-section">
        <div className="container">
          <div className="hero-text">
            <span>Welcome to the Arena</span>
            <h1>What is LoopWar?</h1>
            <p>It’s not just a platform; it’s your personal AI coding dojo. We’re redefining learning by combining AI-guidance with gamified challenges to forge career-ready developers. Stop memorizing, start building.</p>
          </div>
          <div className="hero-card">
            <p>"LoopWar is an online AI learning platform that helps students learn coding in all languages and build software skills in a fun and personalized way. It's like having a smart AI tutor that gives you hints, helps fix your code, and guides you through projects. You can also compete in coding battles, making learning feel like a game!"</p>
          </div>
        </div>
      </section>

      {/* Languages & Tracks Section */}
      <section id="showcase" className="section fade-in-section">
        <div className="container">
          <h2 className="section-title">Master Your Arsenal</h2>
          <p className="section-subtitle">From foundational syntax to complex system architecture, we provide the tracks you need to conquer the tech world.</p>
          <div className="languages-grid">
            <div className="lang-card">Python</div>
            <div className="lang-card">Java</div>
            <div className="lang-card">C++</div>
            <div className="lang-card">JavaScript</div>
            <div className="lang-card">Data Structures</div>
            <div className="lang-card">Algorithms</div>
            <div className="lang-card">System Design</div>
            <div className="lang-card">Databases (SQL)</div>
            <div className="lang-card">Web Development</div>
            <div className="lang-card">AI / Machine Learning</div>
            <div className="lang-card">DevOps & CI/CD</div>
            <div className="lang-card">PHP</div>
          </div>
        </div>
      </section>
      
      {/* AI Features Section */}
      <section id="meetup" className="section ai-features fade-in-section">
        <div className="container">
          <h2 className="section-title">How LoopAI Sharpens Your Skills</h2>
          <p className="section-subtitle">Our AI is more than a tool—it's your mentor, sparring partner, and strategist, available 24/7.</p>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">💡</div>
              <h3>Infinite Problem Generation</h3>
              <p>Never run out of practice. LoopAI creates endless, unique problems tailored to any topic and difficulty level, ensuring you truly master the concepts.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🗺️</div>
              <h3>Personalized Learning Paths</h3>
              <p>No more confusion. Based on your performance, our AI crafts a dynamic roadmap, suggesting what to learn next and identifying your weak spots.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📈</div>
              <h3>Conversational Feedback</h3>
              <p>Get detailed, human-like reports on your code. LoopAI explains your mistakes, suggests improvements, and helps you understand the "why" behind the logic.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section id="community" className="section cta fade-in-section">
        <div className="container">
          <h2 className="section-title">Ready to Join the Battle?</h2>
          <p className="section-subtitle">Your journey from beginner to pro starts here. Sign up for free and start your first challenge today. The arena awaits.</p>
          <Link href="/join">
            <a className="cta-btn">Start Learning Now</a>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;

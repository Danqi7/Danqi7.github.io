import React from 'react';
import { createRoot } from 'react-dom/client';
import { MyNavMenu, SectionNavigation } from './NavBar';
import PublicationList from './PubPost';
import ProjectList from './ProjectPost';
import './input.css';

const courses = [
  ['CPSC452: Deep Learning Theory and Applications', 'Yale, Spring 2025'],
  ['CPSC474: Computer Vision and Biological Perception', 'Yale, Fall 2024'],
  ['COS324: Advanced Programming Technique', 'Princeton, Spring 2022'],
  ['COS429: Computer Vision', 'Princeton, Fall 2021'],
  ['COS326: Functional Programming', 'Princeton, Fall 2020'],
  ['COS226: Data Structures & Algorithms', 'Princeton, Spring 2020'],
  ['EECS324: Operating Systems', 'Northwestern, Spring 2018'],
  ['EECS321: Programming Languages', 'Northwestern, Fall 2017'],
];

function App(): JSX.Element {
  return (
    <div className="academic-page">
      <a className="skip-link" href="#main">Skip to content</a>
      <MyNavMenu showNavigation={false} />
      <main id="main">
        <section className="about-section" id="bio" aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <p>
            I am the co-founder of <a className="plain-link windmirror-link" href="https://windmirror.ai">WindMirror</a>, where we are building
            toward general cell understanding. The goal is to make biology a tractable
            machine learning problem, starting with <a href="https://github.com/windmirrorai/nanomirrors">open infrastructure for AixBio models{' '}
              <img className="inline-project-icon" src="./dist/nanomirrors.png" alt="" width="22" height="16" />
            </a>.
          </p>
          {/* <p>
            I received my Ph.D. in Computer Science from Yale, advised by{' '}
            <a href="https://krishnaswamylab.org">Prof.Smita Krishnaswamy</a>,
            and graduated Magna Cum Laude from Northwestern University and obtained my master’s degree
              from Princeton University. At Princeton, I worked on computer perception and video recognition
              in <a href="https://visualai.princeton.edu">Prof.Olga Russakovsky’s</a> lab.
              Before Princeton, I worked as a software/ML engineer at Meta for two years.
          </p> */}
          <p>
            I received my Ph.D. in Computer Science from Yale, advised by{' '}
            <a className="smita-link" href="https://krishnaswamylab.org">Prof. Smita Krishnaswamy</a>.
            My research focuses on <b>geometry-aware representation learning and generative modeling</b>.
            Specifically, I am interested in deep learning methods that <b>efficiently learn</b> from data,
            despite sparsity, noise, and dropout.
            This includes <a className="plain-link" href="#publication-2">learning the Riemannian metric of the data manifold</a> and{' '}
            <a className="plain-link" href="#publication-1">generative models that walk along the learned manifold</a>.
          </p>
          <p>
            Before that, I
            earned my master&apos;s degree at Princeton, where I worked on computer vision and
            perception in{' '}
            <a className="olga-link" href="https://visualai.princeton.edu">Prof. Olga Russakovsky&apos;s</a> lab, and
            graduated <i>magna cum laude</i> from Northwestern University. Before Princeton, I
            spent two years as a software/machine learning engineer at Meta.
          </p>
          <p>
            Creator of <a href="https://github.com/Danqi7/nano-scGPT">Nano-scGPT</a>,{' '}
            <a className="project-name-link" href="https://github.com/windmirrorai/nanomirrors">
              <img className="inline-project-icon" src="./dist/nanomirrors.png" alt="" width="22" height="16" />
              Nanomirrors
            </a>,{' '}
            <a className="project-name-link" href="https://huggingface.co/datasets/windmirror/perturb_datasets">
              <img className="project-brand-icon" src="./dist/huggingface.svg" alt="" width="20" height="20" />
              Perturb-Datasets
            </a>, and{' '}
            <a className="project-name-link" href="https://particlenotes.com">
              <img className="project-brand-icon" src="./dist/particle-notes.svg" alt="" width="20" height="20" />
              particlenotes.com
            </a>.
          </p>
{/* <details className="background-details">
            <summary>More about my background</summary>
            <p>
              I graduated Magna Cum Laude from Northwestern University and obtained my master’s degree
              from Princeton University. At Princeton, I worked on computer perception and video recognition
              in <a href="https://visualai.princeton.edu">Prof. Olga Russakovsky’s</a> lab.
              Before Princeton, I worked as a software/ML engineer at Meta for two years.
            </p>
          </details> */}
          <SectionNavigation />
        </section>

        <section className="page-section" id="research" aria-labelledby="research-title">
          <h2 id="research-title">Research</h2>
          <PublicationList />
        </section>

        <section className="page-section" id="project" aria-labelledby="software-title">
          <h2 id="software-title">Software</h2>
          <ProjectList />
        </section>
        <section className="page-section" id="teaching" aria-labelledby="teaching-title">
          <h2 id="teaching-title">Teaching</h2>
          <p className="section-note">As a teaching assistant or head teaching assistant.</p>
          <ul className="course-list">
            {courses.map(([course, term]) => (
              <li key={course}><strong>{course}</strong><span>{term}</span></li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="site-footer">© 2026 Danqi Liao.</footer>
    </div>
  );
}

const root = createRoot(document.getElementById('app'));
root.render(<App />);

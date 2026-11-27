import React from 'react';
import SocialLinks from './SocialLinks';

export function SectionNavigation() {
  return (
    <nav className="section-navigation" aria-label="Main navigation">
      <a href="./index.html#research">Research</a>
      <a href="./index.html#project">Software</a>
      <a href="./index.html#teaching">Teaching</a>
      <a href="./blog.html">Writing</a>
    </nav>
  );
}

export function MyNavMenu({ showNavigation = true }: { showNavigation?: boolean }) {
  return (
    <header className="profile-header">
      <img className="profile-photo" src="./dist/profile_pic.jpg"
           alt="Danqi Liao" width="400" height="400" />
      <div className="profile-heading">
        <h1><a href="./index.html">Danqi Liao</a></h1>
        <SocialLinks showLabels />
        <div className="contact-email">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          <span><span className="sr-only">Email: </span>danqiliao [at] gmail [dot] com</span>
        </div>
        {showNavigation && <SectionNavigation />}
      </div>
    </header>
  );
}

export const NavBar = SectionNavigation;

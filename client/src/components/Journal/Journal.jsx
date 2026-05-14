import React from 'react';
import { Link } from 'react-router-dom';
import './Journal.css';

const STATIC_POSTS = [
  { _id: '1', slug: 'before-rebrand-refresh', title: 'Before the rebrand, there was a refresh', excerpt: 'How iterative refinement set the stage for a full brand overhaul — and why small changes often signal bigger shifts.', categories: ['Strategy', 'Journal'], readTime: 4 },
  { _id: '2', slug: 'competition-vs-collaboration', title: 'Competition vs. collaboration', excerpt: 'The tension between competitive instincts and the power of open collaboration — and how the best agencies navigate both.', categories: ['Culture', 'Journal'], readTime: 6 },
  { _id: '3', slug: 'feedback-that-moves-forward', title: 'Feedback that moves forward, not in circles', excerpt: 'How we structure design feedback loops to keep projects moving without losing creative momentum.', categories: ['Design', 'Journal'], readTime: 5 },
  { _id: '4', slug: 'introducing-heyou', title: 'Introducing Heyou: a new chapter', excerpt: 'New name, same team, deeper purpose — and everything that means for our clients and the work ahead.', categories: ['Journal'], readTime: 3 },
];

const BG_COLORS = ['#F0EDE6', '#0A0A0A', '#1C3D5A', '#F0EDE6'];
const TEXT_COLORS = ['var(--black)', 'var(--white)', 'var(--white)', 'var(--black)'];

export default function Journal({ limit = 4, showHeader = true }) {
  const posts = STATIC_POSTS.slice(0, limit);

  return (
    <section className="journal">
      <div className="container">
        {showHeader && (
          <div className="journal__header">
            <div>
              <span className="label">Journal</span>
              <h2 className="display-md journal__title">
                News, insights, and the things we're obsessing over.
              </h2>
            </div>
            <Link to="/journal" className="journal__all-link">
              Read our latest
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        )}

        <div className="journal__grid">
          {posts.map((post, i) => (
            <Link
              key={post._id}
              to={`/journal/${post.slug}`}
              className="journal__card"
              style={{
                '--card-bg': BG_COLORS[i % BG_COLORS.length],
                '--card-text': TEXT_COLORS[i % TEXT_COLORS.length],
              }}>
              <div className="journal__card-inner">
                <div className="journal__card-top">
                  <div className="journal__card-tags">
                    {post.categories.map(cat => (
                      <span key={cat} className="journal__tag">{cat}</span>
                    ))}
                  </div>
                  <div className="journal__card-arrow">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 13L13 3M13 3H5M13 3v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>

                <div className="journal__card-bottom">
                  <h3 className="journal__card-title">{post.title}</h3>
                  <p className="journal__card-excerpt">{post.excerpt}</p>
                  <span className="journal__read-time">{post.readTime} min read</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

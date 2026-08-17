import CPCard from '../components/CPCard';

const cpProfiles = [
  {
    platform: 'Codeforces',
    shortName: 'CF',
    profile: 'Vedantk',
    rating: '1516',
    href: 'https://codeforces.com/profile/Vedantk'
  },
  {
    platform: 'CodeChef',
    shortName: 'CC',
    profile: 'vedantk2006',
    rating: '1604',
    href: 'https://www.codechef.com/users/vedantk2006'
  },
  {
    platform: 'LeetCode',
    shortName: 'LC',
    profile: 'VVKasat',
    rating: '1994',
    href: 'https://leetcode.com/VVKasat/'
  }
];

function CP() {
  return (
    <main>
      <section className="cp-section">
        <div className="container">
          <h1 className="section-title">About CP</h1>
          <p className="section-subtitle">
            I enjoy solving algorithmic problems because it keeps my thinking sharp and helps me write cleaner code.
          </p>

          <div className="cp-grid">
            {cpProfiles.map((profile) => (
              <CPCard key={profile.platform} {...profile} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default CP;

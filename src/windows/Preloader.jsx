import { useEffect, useState } from 'react';

const Preloader = () => {
  const [loading, setLoading] = useState(() => document.readyState !== 'complete');

  useEffect(() => {
    const finish = () => setLoading(false);
    if (document.readyState === 'complete') {
      finish();
      return;
    }
    window.addEventListener('load', finish);
    const timeout = window.setTimeout(finish, 2000);
    return () => {
      window.removeEventListener('load', finish);
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      className={`portfolio-loader${loading ? '' : ' is-ready'}`}
      role="status"
      aria-label="Loading portfolio"
      aria-hidden={!loading}
    >
      <img className="portfolio-loader-logo" src="/images/logo.svg" alt="" />
      <span className="portfolio-loader-track" aria-hidden="true" />
    </div>
  );
};

export default Preloader;

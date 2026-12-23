import { useEffect, useState } from 'react';

const API = 'https://countapi.mileshilliard.com/api/v1';
const VIEW_KEY = 'amankr0075-future-fs-01-portfolio-views';
const DOWNLOAD_KEY = 'amankr0075-future-fs-01-resume-downloads';

const VisitorStats = () => {
  const [views, setViews] = useState(null);
  const [downloads, setDownloads] = useState(null);
  const request = async (path) => (await fetch(`${API}/${path}`)).json();

  useEffect(() => {
    const load = async () => {
      try {
        const counted = sessionStorage.getItem('portfolio-view-counted');
        const viewData = await request(`${counted ? 'get' : 'hit'}/${VIEW_KEY}`);
        sessionStorage.setItem('portfolio-view-counted', 'true');
        const downloadData = await request(`get/${DOWNLOAD_KEY}`);
        setViews(viewData.value ?? 0);
        setDownloads(downloadData.value ?? 0);
      } catch { setViews(0); setDownloads(0); }
    };
    const countDownload = async () => { try { const data = await request(`hit/${DOWNLOAD_KEY}`); setDownloads(data.value ?? 0); } catch { /* non-critical */ } };
    load();
    window.addEventListener('resume-downloaded', countDownload);
    return () => window.removeEventListener('resume-downloaded', countDownload);
  }, []);

  return <div className="visitor-stats"><span><b>{views ?? '—'}</b> portfolio views</span><i /><span><b>{downloads ?? '—'}</b> resume downloads</span></div>;
};

export default VisitorStats;

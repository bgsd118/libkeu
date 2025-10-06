// Automatic redirect to mobile version if accessed from a mobile device.
// Detects mobile user agents or narrow viewports and redirects to the corresponding
// path under the `/mobile` folder. This logic matches the previous inline script
// but is now placed in an external module to satisfy Content Security Policy.

const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) || window.innerWidth < 640;
if (isMobile && !/\/mobile\//.test(location.pathname)) {
  const mapping = {
    'index.html': 'mobile/index.html',
    'entries.html': 'mobile/jurnal.html',
    'reports.html': 'mobile/laporan.html',
    'payroll.html': 'mobile/payroll.html',
    'projects.html': 'mobile/index.html',
    'accounts.html': 'mobile/index.html',
    'users.html': 'mobile/index.html'
  };
  const file = location.pathname.split('/').pop();
  const target = mapping[file] || 'mobile/index.html';
  window.location.href = `${target}${location.search}`;
}
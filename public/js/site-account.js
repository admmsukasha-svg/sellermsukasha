/* MSUKASHA seller portal account display. Uses existing API only. */
(async function () {
  const loginLinks = Array.from(document.querySelectorAll('a[href]')).filter(a => /(^|\/)(login|pages\/login\.html|login\.html)(\?|#|$)/i.test(a.getAttribute('href') || '') && /sign\s*in|login/i.test(a.textContent || ''));
  if (!loginLinks.length) return;
  try {
    const response = await fetch('/api/auth/check', { credentials: 'include', cache: 'no-store' });
    if (!response.ok) return;
    const auth = await response.json();
    if (!auth.loggedIn) return;
    // Existing API returns companyName, not representativeName/person name.
    const displayName = (auth.companyName || 'My Dashboard').trim();
    loginLinks.forEach(link => {
      link.href = '/dashboard';
      link.textContent = displayName;
      link.setAttribute('aria-label', 'Open seller dashboard');
      link.classList.add('msu-account-link');
      link.style.maxWidth = '190px';
      link.style.overflow = 'hidden';
      link.style.textOverflow = 'ellipsis';
      link.style.whiteSpace = 'nowrap';
    });
  } catch (error) {
    // Keep the original sign-in link if the existing API is unavailable.
  }
})();

// Trial list form on the landing page: submit to Netlify Forms without leaving the page.
const trialForm = document.getElementById('trial-form');
if (trialForm) {
  trialForm.addEventListener('submit', async event => {
    event.preventDefault();
    const status = document.getElementById('status');
    const button = trialForm.querySelector('button[type="submit"]');
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        body: new URLSearchParams(new FormData(trialForm)).toString()
      });
      if (!response.ok) throw new Error('Submission failed');
      if (typeof gtag === 'function') gtag('event', 'generate_lead', {form_name: 'good-growth-interest'});
      location.assign('/thank-you.html');
    } catch {
      status.textContent = 'We couldn’t confirm it went through. Please try again or email ian@allgoodgrowth.com. Your details are still here.';
      button.disabled = false;
    }
  });
}
// When a "Join the trial list" link is used, put the cursor in the first field.
document.querySelectorAll('a[href="#join"]').forEach(link => link.addEventListener('click', () => {
  setTimeout(() => { const first = document.querySelector('#trial-form input[name="name"]'); if (first) first.focus({preventScroll: true}); }, 400);
}));

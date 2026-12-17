const SURVEY_URL = "https://forms.gle/MWAnFBHNd5nPUQAA9";

    const menuButton = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('.desktop-nav');
    function closeMenu() {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
      document.body.classList.remove('menu-open');
    }
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      document.body.classList.toggle('menu-open', isOpen);
    });
    navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMenu(); });

    const surveyLinks = document.querySelectorAll('.survey-cta');
    if (SURVEY_URL && /^https:\/\/(docs\.google\.com\/forms|forms\.gle)\//.test(SURVEY_URL)) {
      surveyLinks.forEach(link => {
        link.href = SURVEY_URL;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.classList.remove('survey-disabled');
        link.querySelector('.survey-label').textContent = 'Take the research survey';
        link.removeAttribute('aria-disabled');
      });
      document.querySelector('#survey-status').innerHTML = '<strong>The research survey is available.</strong> Participation is voluntary. Please read the form introduction and privacy note before responding.';
    } else {
      surveyLinks.forEach(link => {
        link.href = '#survey-status';
        link.classList.add('survey-disabled');
        link.setAttribute('aria-disabled', 'true');
        link.addEventListener('click', event => { event.preventDefault(); showToast('The survey link has not been added yet.'); document.querySelector('#survey-status').scrollIntoView({behavior: 'smooth'}); });
      });
    }

    const inviteText = 'Hello! I am sharing Sakhii, an early-stage research initiative exploring women’s everyday travel experiences and independent mobility. The research is voluntary and aims to understand real challenges before exploring possible solutions. Please review the project information and participate only if you are comfortable. Survey: https://forms.gle/MWAnFBHNd5nPUQAA9. Sakhii is currently in its research phase and is not an emergency service.';
    const toast = document.getElementById('toast');
    let toastTimer;
    function showToast(message) {
      toast.textContent = message;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    }
    async function copyText(text) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        const field = document.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        let copied = false;
        try { copied = document.execCommand('copy'); } catch (e) { copied = false; }
        field.remove();
        return copied;
      }
    }
    document.getElementById('copy-invite').addEventListener('click', async () => {
      const copied = await copyText(inviteText);
      document.getElementById('copy-feedback').textContent = copied ? 'Invitation copied. You can paste it into a message.' : 'Copy was unavailable in this browser.';
      showToast(copied ? 'Invitation copied' : 'Could not copy invitation');
    });
    document.getElementById('share-page').addEventListener('click', async () => {
      if (navigator.share) {
        try { await navigator.share({title: document.title, text: 'Learn about Sakhii, an early-stage research initiative on women’s travel experiences.', url: location.href}); }
        catch (error) { if (error.name !== 'AbortError') showToast('Sharing was unavailable.'); }
      } else {
        const copied = await copyText(location.href);
        showToast(copied ? 'Page link copied' : 'Sharing is unavailable in this browser');
      }
    });

    document.getElementById('year').textContent = new Date().getFullYear();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('IntersectionObserver' in window && !reduceMotion) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, {threshold: 0.12});
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
    }

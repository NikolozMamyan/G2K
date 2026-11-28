(() => {
  document.documentElement.classList.add('js');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 980px)');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#main-navigation');

  const closeMenu = (restoreFocus = false) => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    if (restoreFocus) menuButton.focus();
  };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.nav')) closeMenu();
  });
  mobile.addEventListener('change', () => closeMenu());

  const motionButton = document.querySelector('[data-motion-toggle]');
  motionButton.hidden = reducedMotion.matches;
  reducedMotion.addEventListener('change', () => { motionButton.hidden = reducedMotion.matches; });
  motionButton.addEventListener('click', () => {
    const paused = document.body.classList.toggle('motion-paused');
    motionButton.setAttribute('aria-pressed', String(paused));
    motionButton.textContent = paused ? 'Reprendre les animations' : 'Mettre les animations en pause';
  });

  const nav = document.querySelector('.nav');
  const progressBar = document.createElement('span');
  progressBar.className = 'scroll-progress';
  progressBar.setAttribute('aria-hidden', 'true');
  nav.append(progressBar);
  const immersive = document.querySelector('.fm-shell');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('is-scrolled', y > 24);
    progressBar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    if (immersive) {
      const rect = immersive.getBoundingClientRect();
      const hide = rect.top <= nav.offsetHeight && rect.bottom >= window.innerHeight * .5 && !nav.contains(document.activeElement);
      if (hide && menuButton.getAttribute('aria-expanded') === 'true') closeMenu();
      nav.classList.toggle('is-hidden', hide);
    }
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const form = document.querySelector('#quote-form');
  if (!form) return;

  const success = document.querySelector('#quote-success');
  const next = document.querySelector('#quote-next');
  const back = document.querySelector('#quote-back');
  const submitError = document.querySelector('#quote-error');
  const addresses = document.querySelector('#quote-addresses');
  const labels = { livraison: 'livraison', demenagement: 'déménagement', question: 'renseignement' };
  const stepNames = { 1: 'Votre besoin', 2: 'Le trajet', 3: 'Vos coordonnées' };
  const type = () => form.elements.namedItem('type').value;
  const field = name => form.elements.namedItem(name);
  const steps = () => type() === 'question' ? [1, 3] : [1, 2, 3];
  const message = field('message');
  let currentStep = 1;
  let reached = 1;
  let submitting = false;

  const showStep = (step, focus = true) => {
    currentStep = step;
    const activeSteps = steps();
    const index = activeSteps.indexOf(step);
    reached = Math.max(reached, step);
    form.querySelectorAll('[data-step]').forEach(pane => { pane.hidden = Number(pane.dataset.step) !== step; });
    document.querySelectorAll('[data-step-indicator]').forEach(indicator => {
      const number = Number(indicator.dataset.stepIndicator);
      const position = activeSteps.indexOf(number);
      indicator.hidden = position === -1;
      indicator.classList.toggle('cur', number === step);
      indicator.classList.toggle('ok', position < index && position !== -1);
      indicator.querySelector('button').disabled = number === step || number > reached || position === -1;
      indicator.querySelector('b').textContent = String(position + 1).padStart(2, '0');
      if (number === step) indicator.setAttribute('aria-current', 'step');
      else indicator.removeAttribute('aria-current');
    });
    document.querySelector('#quote-step-label').textContent = `Étape ${index + 1} / ${activeSteps.length}`;
    const progress = document.querySelector('#quote-progress');
    progress.setAttribute('aria-valuemax', String(activeSteps.length));
    progress.setAttribute('aria-valuenow', String(index + 1));
    progress.setAttribute('aria-valuetext', `Étape ${index + 1} sur ${activeSteps.length} : ${stepNames[step]}`);
    progress.querySelector('i').style.width = `${(index + 1) / activeSteps.length * 100}%`;
    back.hidden = index === 0;
    next.querySelector('span').textContent = index === activeSteps.length - 1 ? 'Envoyer ma demande' : 'Continuer';
    if (focus) {
      const title = form.querySelector(`[data-step="${step}"] .q`);
      form.querySelector(`[data-step="${step}"]`).scrollTop = 0;
      title.focus({ preventScroll: true });
    }
  };
  const updateType = () => {
    const value = type();
    addresses.disabled = value === 'question';
    form.querySelectorAll('input[name="type"]').forEach(input => {
      input.closest('.opt').classList.toggle('sel', input.checked);
      input.removeAttribute('aria-invalid');
    });
    form.querySelectorAll('[data-for]').forEach(group => {
      group.hidden = group.dataset.for !== value;
      group.querySelectorAll('input').forEach(input => { input.disabled = group.hidden; });
    });
    const isQuestion = value === 'question';
    document.querySelector('#message-label').textContent = isQuestion ? 'Votre question' : 'Précisions';
    document.querySelector('#message-hint').textContent = isQuestion ? '*' : '— facultatif';
    document.querySelector('#message-hint').classList.toggle('req', isQuestion);
    message.required = isQuestion;
    message.placeholder = isQuestion ? 'Posez-nous votre question…' : value === 'livraison' ? 'Dimensions, poids, étage, accès…' : 'Étage, ascenseur, accès, volume…';
    document.querySelector('#type-error').hidden = true;
    showStep(currentStep, false);
  };
  const errorFor = input => document.querySelector(`#${input.id}-error`);
  const clearError = input => {
    input.setCustomValidity('');
    input.classList.remove('bad');
    input.removeAttribute('aria-invalid');
    const error = errorFor(input);
    if (error) error.hidden = true;
  };
  const checkInput = input => {
    clearError(input);
    input.classList.remove('good');
    input.value = input.value.trim();
    let error = '';
    if (['pickup', 'delivery'].includes(input.name) && input.value.length < 5) error = 'Indiquez une adresse complète : rue, code postal et ville.';
    if (input.name === 'name' && input.value.length < 2) error = 'Indiquez votre prénom et votre nom.';
    if (input.name === 'phone') {
      const digits = input.value.replace(/\D/g, '');
      if (digits.length < 9 || digits.length > 15 || !/^[+\d\s().-]+$/.test(input.value)) error = 'Indiquez un numéro de téléphone valide.';
    }
    if (input.name === 'email' && (!input.value || input.validity.typeMismatch)) error = 'Indiquez une adresse e-mail valide.';
    if (input.name === 'message' && input.required && input.value.length < 5) error = 'Écrivez votre question en quelques mots.';
    if (error) input.setCustomValidity(error);
    if (!input.checkValidity()) {
      input.classList.add('bad');
      input.setAttribute('aria-invalid', 'true');
      const message = errorFor(input);
      message.textContent = error || 'Vérifiez cette information.';
      message.hidden = false;
      return false;
    }
    if (input.value) input.classList.add('good');
    return true;
  };
  const validateStep = step => {
    if (step === 1) {
      const valid = Boolean(type());
      document.querySelector('#type-error').hidden = valid;
      form.querySelectorAll('input[name="type"]').forEach(input => { input.setAttribute('aria-invalid', String(!valid)); });
      return valid ? null : form.querySelector('input[name="type"]');
    }
    let firstInvalid = null;
    form.querySelectorAll(`[data-step="${step}"] .inp[required]`).forEach(input => {
      if (!checkInput(input)) firstInvalid ||= input;
    });
    return firstInvalid;
  };
  const goNext = async () => {
    if (submitting) return;
    submitError.hidden = true;
    const invalid = validateStep(currentStep);
    if (invalid) { invalid.focus(); return; }
    const activeSteps = steps();
    const index = activeSteps.indexOf(currentStep);
    if (index < activeSteps.length - 1) { showStep(activeSteps[index + 1]); return; }
    for (const step of activeSteps) {
      const firstInvalid = validateStep(step);
      if (firstInvalid) { showStep(step, false); firstInvalid.focus(); return; }
    }
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData);
    if (payload.type === 'livraison') payload.items = formData.getAll('items');
    const fieldsets = [...form.querySelectorAll('fieldset')];
    const disabledStates = fieldsets.map(fieldset => fieldset.disabled);
    submitting = true;
    next.disabled = true;
    back.disabled = true;
    form.setAttribute('aria-busy', 'true');
    fieldsets.forEach(fieldset => { fieldset.disabled = true; });
    document.querySelectorAll('[data-step-indicator] button').forEach(button => { button.disabled = true; });
    next.querySelector('span').textContent = 'Envoi en cours…';
    let errorMessage = '';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        errorMessage = typeof result?.message === 'string' ? result.message : 'L’envoi a échoué. Réessayez ou contactez-nous directement.';
        throw new Error('Contact request failed');
      }
      const firstName = payload.name.trim().split(/\s+/)[0];
      document.querySelector('#success-name').textContent = firstName ? ` ${firstName}` : '';
      document.querySelector('#success-type').textContent = labels[payload.type];
      form.hidden = true;
      success.hidden = false;
      document.querySelectorAll('[data-step-indicator]:not([hidden])').forEach(indicator => {
        indicator.classList.remove('cur');
        indicator.classList.add('ok');
        indicator.removeAttribute('aria-current');
      });
      document.querySelector('.layout').classList.add('is-done');
      document.querySelector('#success-title').focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch {
      submitError.textContent = errorMessage || 'La connexion a été interrompue. Réessayez ou contactez-nous directement.';
      submitError.hidden = false;
      submitError.focus({ preventScroll: true });
    } finally {
      submitting = false;
      next.disabled = false;
      back.disabled = false;
      form.removeAttribute('aria-busy');
      fieldsets.forEach((fieldset, index) => { fieldset.disabled = disabledStates[index]; });
      if (!form.hidden) showStep(currentStep, false);
    }
  };

  form.querySelectorAll('input[name="type"]').forEach(input => {
    input.addEventListener('change', updateType);
    input.closest('.opt').addEventListener('click', event => {
      if (event.detail === 0) return;
      setTimeout(() => { if (input.checked && currentStep === 1) goNext(); }, 260);
    });
  });
  form.querySelectorAll('.inp').forEach(input => {
    input.addEventListener('input', () => { if (input.classList.contains('bad')) clearError(input); input.classList.remove('good'); });
    if (input.required || input.id === 'message') input.addEventListener('blur', () => { if (input.value.trim() || input.classList.contains('bad')) checkInput(input); });
  });
  field('phone').addEventListener('input', event => {
    const input = event.target;
    if (event.inputType && event.inputType.startsWith('delete')) return;
    const digits = input.value.replace(/\D/g, '');
    if (/^0\d{0,9}$/.test(digits) && /^[\d\s.]*$/.test(input.value)) input.value = digits.replace(/(\d{2})(?=\d)/g, '$1 ');
  });
  const date = field('date');
  date.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  document.querySelector('#swap-addresses').addEventListener('click', event => {
    [field('pickup').value, field('delivery').value] = [field('delivery').value, field('pickup').value];
    clearError(field('pickup'));
    clearError(field('delivery'));
    event.currentTarget.classList.remove('spin');
    void event.currentTarget.offsetWidth;
    event.currentTarget.classList.add('spin');
  });
  document.querySelectorAll('[data-goto]').forEach(button => {
    button.addEventListener('click', () => showStep(Number(button.dataset.goto)));
  });
  back.addEventListener('click', () => showStep(steps()[steps().indexOf(currentStep) - 1]));
  form.addEventListener('submit', event => {
    event.preventDefault();
    goNext();
  });
  document.querySelector('#quote-reset').addEventListener('click', () => {
    submitError.hidden = true;
    form.reset();
    form.querySelectorAll('.inp').forEach(input => { clearError(input); input.classList.remove('good'); });
    success.hidden = true;
    form.hidden = false;
    document.querySelector('.layout').classList.remove('is-done');
    currentStep = 1;
    reached = 1;
    updateType();
    showStep(1);
  });
  const initialType = new URLSearchParams(window.location.search).get('besoin');
  if (Object.hasOwn(labels, initialType)) {
    form.querySelector(`input[value="${initialType}"]`).checked = true;
    updateType();
    showStep(steps()[1], false);
  } else updateType();
})();


const form         = document.getElementById('registrationForm');
const submitBtn    = document.getElementById('submitBtn');
const btnText      = submitBtn.querySelector('.btn-text');
const btnLoader    = submitBtn.querySelector('.btn-loader');
const successCard  = document.getElementById('successCard');
const successText  = document.getElementById('successText');
const resetBtn     = document.getElementById('resetBtn');

const fields = {
  name:   { el: document.getElementById('name'),   err: document.getElementById('nameError')   },
  roll:   { el: document.getElementById('roll'),   err: document.getElementById('rollError')   },
  email:  { el: document.getElementById('email'),  err: document.getElementById('emailError')  },
  branch: { el: document.getElementById('branch'), err: document.getElementById('branchError') },
};
function validateField(key) {
  const { el, err } = fields[key];
  const val = el.value.trim();
  let valid = true;

  if (key === 'name') {
    valid = val.length >= 3;
  } else if (key === 'roll') {
    valid = /^[A-Za-z0-9]{4,12}$/.test(val);
  } else if (key === 'email') {
    valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  } else if (key === 'branch') {
    valid = val !== '';
  }

  el.classList.toggle('invalid', !valid);
  err.classList.toggle('visible', !valid);

  return valid;
}

Object.keys(fields).forEach(key => {
  fields[key].el.addEventListener('blur', () => validateField(key));
  fields[key].el.addEventListener('input', () => {
    fields[key].el.classList.remove('invalid');
    fields[key].err.classList.remove('visible');
  });
});

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const results = Object.keys(fields).map(key => validateField(key));
  const allValid = results.every(Boolean);

  if (!allValid) return;
  submitBtn.disabled = true;
  btnText.style.display = 'none';
  btnLoader.style.display = 'inline';

  setTimeout(() => {
    const name   = fields.name.el.value.trim();
    const branch = fields.branch.el.value;

    form.style.display = 'none';
    successText.textContent =
      `Hey ${name} 👋, you're registered for TechFusion Summit 2026 under ${branch}. `;
    successCard.classList.add('visible');
  }, 1500);
});


resetBtn.addEventListener('click', function () {
 
  Object.keys(fields).forEach(key => {
    fields[key].el.value = '';
    fields[key].el.classList.remove('invalid');
    fields[key].err.classList.remove('visible');
  });

 
  submitBtn.disabled = false;
  btnText.style.display = 'inline';
  btnLoader.style.display = 'none';

 
  successCard.classList.remove('visible');
  form.style.display = 'block';
});
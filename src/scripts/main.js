import { initUi } from './ui.js';
import { initCalc } from './calc.js';
import { initForms } from './forms.js';
import { initBooking } from './booking.js';
import { initDash } from './dashboard.js';
import './quotes.js';
import './chat.js';

initUi(); initCalc(); initForms(); initBooking(); initDash();

// Motion and 3D load after the page is usable, and only for people who have not asked for reduced motion.
if (document.documentElement.classList.contains('motion')) {
  import('./motion.js').then((m) => m.initMotion()).catch(() => { document.documentElement.classList.add('shown'); document.documentElement.classList.remove('has-splash'); });
}

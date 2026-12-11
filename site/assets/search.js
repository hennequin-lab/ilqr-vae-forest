(() => {
const notes = [{"id":"81dc9fb4","title":"A component is a description that holds no tensor","url":"/ilqr-vae-forest/notes/81dc9fb4/","tags":["impl"],"aliases":[]},
{"id":"8f15e025","title":"A covariance factor is its parameters","url":"/ilqr-vae-forest/notes/8f15e025/","tags":["covariance"],"aliases":[]},
{"id":"8ff915ca","title":"A finite-difference check disagrees with the bound's gradient","url":"/ilqr-vae-forest/notes/8ff915ca/","tags":["elbo","practice"],"aliases":[]},
{"id":"520a3ccb","title":"A model is a value, not a functor","url":"/ilqr-vae-forest/notes/520a3ccb/","tags":["impl"],"aliases":[]},
{"id":"9653af0f","title":"A recognition is four maps","url":"/ilqr-vae-forest/notes/9653af0f/","tags":["impl"],"aliases":[]},
{"id":"1d64ec58","title":"A trial is a time series of observations","url":"/ilqr-vae-forest/notes/1d64ec58/","tags":["model"],"aliases":[]},
{"id":"6ab1ad7a","title":"A truncated solve is a bias you can watch","url":"/ilqr-vae-forest/notes/6ab1ad7a/","tags":["method"],"aliases":[]},
{"id":"161268a2","title":"Beta is a tensor argument, and the KL warm-up","url":"/ilqr-vae-forest/notes/161268a2/","tags":["elbo"],"aliases":["the KL warm-up"]},
{"id":"189d053a","title":"Bidirectional encoders infer the initial state","url":"/ilqr-vae-forest/notes/189d053a/","tags":["lfads"],"aliases":[]},
{"id":"dcfbd66f","title":"Check the gradient against a live density","url":"/ilqr-vae-forest/notes/dcfbd66f/","tags":["practice"],"aliases":[]},
{"id":"8a15572b","title":"Curvature factors are stopped; scales are learned","url":"/ilqr-vae-forest/notes/8a15572b/","tags":["covariance"],"aliases":[]},
{"id":"23284700","title":"Damping finds the solution; it is not part of the map","url":"/ilqr-vae-forest/notes/23284700/","tags":["lqr"],"aliases":["Levenberg-Marquardt damping"]},
{"id":"65b19475","title":"Every time loop is a scan","url":"/ilqr-vae-forest/notes/65b19475/","tags":["impl"],"aliases":[]},
{"id":"d4575dbb","title":"Forward and reverse mode are transposes of each other","url":"/ilqr-vae-forest/notes/d4575dbb/","tags":["lqr"],"aliases":[]},
{"id":"ef1762d0","title":"Four dynamics, one forward map","url":"/ilqr-vae-forest/notes/ef1762d0/","tags":["components"],"aliases":[]},
{"id":"1470c416","title":"Four reading paths through the forest","url":"/ilqr-vae-forest/notes/1470c416/","tags":["meta"],"aliases":[]},
{"id":"ec85a314","title":"Heavy-tailed priors make inferred inputs sparse","url":"/ilqr-vae-forest/notes/ec85a314/","tags":["components"],"aliases":[]},
{"id":"003c0eeb","title":"Index of all notes","url":"/ilqr-vae-forest/notes/003c0eeb/","tags":["meta"],"aliases":[]},
{"id":"6e95116c","title":"Inputs drive the state; the state emits the observation","url":"/ilqr-vae-forest/notes/6e95116c/","tags":["model"],"aliases":[]},
{"id":"4238b933","title":"Kronecker: a factor over time, a factor over dimensions","url":"/ilqr-vae-forest/notes/4238b933/","tags":["covariance"],"aliases":[]},
{"id":"index","title":"Map of the iLQR-VAE forest","url":"/ilqr-vae-forest/notes/index/","tags":["meta"],"aliases":["index","forest map","start here"]},
{"id":"f7fd6978","title":"Model.init is the one draw","url":"/ilqr-vae-forest/notes/f7fd6978/","tags":["impl"],"aliases":[]},
{"id":"d78a8e77","title":"Model.structure is what Rune takes","url":"/ilqr-vae-forest/notes/d78a8e77/","tags":["impl"],"aliases":[]},
{"id":"ffa0941b","title":"No analytic Jacobians anywhere","url":"/ilqr-vae-forest/notes/ffa0941b/","tags":["components"],"aliases":[]},
{"id":"8dd48335","title":"Notation of the forest","url":"/ilqr-vae-forest/notes/8dd48335/","tags":["meta"],"aliases":[]},
{"id":"bb101453","title":"On a linear-Gaussian model the Laplace covariance is exact","url":"/ilqr-vae-forest/notes/bb101453/","tags":["covariance"],"aliases":[]},
{"id":"a81a0e7b","title":"One iLQR iteration is one LQR problem","url":"/ilqr-vae-forest/notes/a81a0e7b/","tags":["lqr"],"aliases":[]},
{"id":"20116c23","title":"Sampling the KL instead of computing it","url":"/ilqr-vae-forest/notes/20116c23/","tags":["elbo"],"aliases":[]},
{"id":"e03f6bbb","title":"Shapes are checked, not typed","url":"/ilqr-vae-forest/notes/e03f6bbb/","tags":["practice","impl"],"aliases":[]},
{"id":"b4bf0701","title":"Sticking the landing: the path-derivative estimator","url":"/ilqr-vae-forest/notes/b4bf0701/","tags":["elbo"],"aliases":["the path-derivative estimator"]},
{"id":"ba38280e","title":"Swapping the recognition is one argument","url":"/ilqr-vae-forest/notes/ba38280e/","tags":["lfads","impl"],"aliases":[]},
{"id":"0402260c","title":"The ELBO in one page","url":"/ilqr-vae-forest/notes/0402260c/","tags":["elbo"],"aliases":["the bound"]},
{"id":"c0f8a0e3","title":"The Hessian blocks' tangents are never needed","url":"/ilqr-vae-forest/notes/c0f8a0e3/","tags":["lqr"],"aliases":[]},
{"id":"a3726c66","title":"The LFADS recognition","url":"/ilqr-vae-forest/notes/a3726c66/","tags":["lfads"],"aliases":[]},
{"id":"5a5df375","title":"The Laplace covariance is free","url":"/ilqr-vae-forest/notes/5a5df375/","tags":["covariance"],"aliases":[]},
{"id":"68844f13","title":"The MGU needs its gate bias","url":"/ilqr-vae-forest/notes/68844f13/","tags":["components"],"aliases":["the minimal gated unit"]},
{"id":"758ad837","title":"The Riccati backward pass has two halves","url":"/ilqr-vae-forest/notes/758ad837/","tags":["lqr"],"aliases":[]},
{"id":"7c5bc43c","title":"The bound is a Monte-Carlo average","url":"/ilqr-vae-forest/notes/7c5bc43c/","tags":["elbo"],"aliases":[]},
{"id":"28ddef12","title":"The controller makes the posterior autoregressive","url":"/ilqr-vae-forest/notes/28ddef12/","tags":["lfads"],"aliases":[]},
{"id":"2a66a9b5","title":"The covariance of q is a design choice","url":"/ilqr-vae-forest/notes/2a66a9b5/","tags":["covariance"],"aliases":[]},
{"id":"9824949e","title":"The encoder's cost is the negative log joint","url":"/ilqr-vae-forest/notes/9824949e/","tags":["method"],"aliases":[]},
{"id":"de04d728","title":"The four random objects of a trial","url":"/ilqr-vae-forest/notes/de04d728/","tags":["model"],"aliases":[]},
{"id":"84de8450","title":"The gain is the whole policy","url":"/ilqr-vae-forest/notes/84de8450/","tags":["lqr"],"aliases":[]},
{"id":"f8db7c68","title":"The horizon belongs to the recognition","url":"/ilqr-vae-forest/notes/f8db7c68/","tags":["model"],"aliases":[]},
{"id":"7dcc3592","title":"The implicit derivative never unrolls the iterations","url":"/ilqr-vae-forest/notes/7dcc3592/","tags":["lqr"],"aliases":["the implicit VJP of the solve"]},
{"id":"a1ea7d4d","title":"The initial state is a latent","url":"/ilqr-vae-forest/notes/a1ea7d4d/","tags":["model"],"aliases":[]},
{"id":"10b3b178","title":"The innovations are independent Gaussians","url":"/ilqr-vae-forest/notes/10b3b178/","tags":["covariance"],"aliases":[]},
{"id":"9fb2a465","title":"The linear-nonlinear cell is the paper's attractor model","url":"/ilqr-vae-forest/notes/9fb2a465/","tags":["components"],"aliases":[]},
{"id":"b2769b99","title":"The mean of q is a mode, not a sample","url":"/ilqr-vae-forest/notes/b2769b99/","tags":["method"],"aliases":[]},
{"id":"17dc4e28","title":"The mini-batch is an argument of the compiled step","url":"/ilqr-vae-forest/notes/17dc4e28/","tags":["impl"],"aliases":[]},
{"id":"b9dfb04e","title":"The update runs on the root only","url":"/ilqr-vae-forest/notes/b9dfb04e/","tags":["mpi"],"aliases":[]},
{"id":"480c7e07","title":"The value Hessian at step zero is the initial state's precision","url":"/ilqr-vae-forest/notes/480c7e07/","tags":["lqr"],"aliases":[]},
{"id":"deb98eab","title":"Training over MPI splits the trials","url":"/ilqr-vae-forest/notes/deb98eab/","tags":["mpi"],"aliases":[]},
{"id":"2006c2d2","title":"Two checks that the encoder is right","url":"/ilqr-vae-forest/notes/2006c2d2/","tags":["practice"],"aliases":[]},
{"id":"b1d85c90","title":"Two likelihoods: a Gaussian readout and spike counts","url":"/ilqr-vae-forest/notes/b1d85c90/","tags":["components"],"aliases":[]},
{"id":"a9acc8d2","title":"What a NaN means in this library","url":"/ilqr-vae-forest/notes/a9acc8d2/","tags":["practice"],"aliases":[]},
{"id":"79361262","title":"Why infer inputs rather than state noise","url":"/ilqr-vae-forest/notes/79361262/","tags":["model"],"aliases":[]},
{"id":"61e1b8fd","title":"iLQR-VAE in one page","url":"/ilqr-vae-forest/notes/61e1b8fd/","tags":["method"],"aliases":["the method in one page"]}];
const $ = (id) => document.getElementById(id);
let active = 0;
const modal = $('search-modal'), input = $('search-input'), results = $('search-results');
if (!modal || !input || !results) return;
const hay = (n) => [n.title, n.id, ...(n.tags || []), ...(n.aliases || [])].join(' ').toLowerCase();
const score = (n, q) => { const h = hay(n); const t = n.title.toLowerCase(); if (t === q) return 100; if (t.startsWith(q)) return 80; if (h.includes(q)) return 40 - Math.min(20, h.indexOf(q)); return -1; };
function escapeHtml(s) { return s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function render() {
  const q = input.value.trim().toLowerCase();
  const matches = (q ? notes.map(n => [score(n, q), n]).filter(x => x[0] >= 0).sort((a,b) => b[0] - a[0] || a[1].title.localeCompare(b[1].title)).map(x => x[1]) : notes).slice(0, 12);
  active = Math.min(active, Math.max(0, matches.length - 1));
  results.innerHTML = matches.length ? matches.map((n, i) => `<li><a href="${n.url}" class="block px-4 py-3 no-underline text-gray-300 hover:bg-gray-800 transition-colors" ${i === active ? 'style="background:rgb(55 65 81)"' : ''}><span class="block text-gray-200 font-semibold">${escapeHtml(n.title)}</span><span class="block text-gray-500 text-xs mt-0.5">${escapeHtml(n.tags.map(t => '#' + t).join(' '))}</span></a></li>`).join('') : '<li class="text-gray-500 px-4 py-3">No matching notes</li>';
}
function openSearch() { modal.hidden = false; active = 0; input.value = ''; render(); setTimeout(() => input.focus(), 0); }
function closeSearch() { modal.hidden = true; }
const openBtn = $('search-open');
openBtn && openBtn.addEventListener('click', openSearch);
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
  if (modal.hidden) return;
  if (e.key === 'Escape') { e.preventDefault(); closeSearch(); }
  if (e.key === 'ArrowDown') { e.preventDefault(); active++; render(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(0, active - 1); render(); }
  if (e.key === 'Enter') { const links = results.querySelectorAll('a'); const a = links[active] || links[0]; if (a) a.click(); }
});
modal.addEventListener('click', (e) => { if (e.target === modal) closeSearch(); });
input.addEventListener('input', () => { active = 0; render(); });
const thm = document.getElementById('theme-toggle');
thm && thm.addEventListener('click', () => {
  const h = document.documentElement;
  const c = h.getAttribute('data-theme') || 'dark';
  const n = c === 'dark' ? 'light' : 'dark';
  h.setAttribute('data-theme', n);
  localStorage.setItem('eg-theme', n);
});
})();

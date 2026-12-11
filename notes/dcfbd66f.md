+++
id = "dcfbd66f"
title = "Check the gradient against a live density"
created = 2026-12-01T09:00:00Z
updated = 2026-12-01T09:00:00Z
tags = ["practice"]
aliases = []
+++
# Check the gradient against a live density

A gradient check needs a function. The [[0402260c|bound]] is not one: its gradient
is an estimator, because [[b4bf0701|sticking the landing]] stops the density's
parameters and the draws change when the parameters do
([[8ff915ca|A finite-difference check disagrees with the bound's gradient]]).

The library ships the fix as a second entry point, one function away:

```ocaml
val log_prob
  :  ('w, 'd, 'l, 'e, 'r, 's) t
  -> ('w, 'd, 'l, 'e, 's) generative
  -> ('w, 'd, 'l, 'e, 's) gparams
  -> params:'r
  -> ?solve:solve
  -> ('w, 's) value          (* the data *)
  -> ('w, 's) samples        (* latents from elsewhere *)
  -> ('w, 's) value          (* log q, with live parameters *)
```

> `log_prob` evaluates the same density with live parameters, for objectives that
> differentiate through the density itself.

So the test is: build a posterior with `infer`, score it with `log_prob`, and run
`Rune.check_grads` on the composition against the recognition's parameters and the
generative ones. That *is* a function of its arguments — the latents are supplied,
not resampled — so a central difference converges to it, and a discrepancy names the
term that is wrong.

The suite does this in four places, and the four are the four things that can be
wrong:

| test | covers |
| --- | --- |
| `test_lfads_gradients` | the recurrent encoder's parameters |
| `test_laplace_gradient` | the Laplace covariance's one scale and the solve's VJP |
| `test_initial_state_gradient` | the initial state's precision and the prior |
| `test_elbo_gradient` | the whole path, draws included |

Three notes on doing this well.

**Check the covariance's scale, not just its mean.** `test_laplace_scale` exists
because the Laplace family has exactly one learned parameter, so a bug in it is a
bug in the whole covariance. The check is cheap and it is the one that fails when
the factor stops being detached or the scale stops being applied
([[8a15572b|Curvature factors are stopped]]).

**A finite-difference check of the solve is not a finite-difference check of the
bound.** Both are worth running; they test different maps. The solve's map
$theta ↦ (x_0^star, u^star)$ is exact and testable against central
differences directly, and the bound's is not
([[2006c2d2|Two checks that the encoder is right]] has the sharper version).

**`Rune.check_grads` is the tool, not a hand-rolled loop.** It perturbs every leaf of
a structure and compares forward and reverse mode, which is also how the adjoint
identity gets checked ([[d4575dbb|Forward and reverse mode are transposes]]).

The general shape of the advice: when an objective is stochastic, find the
sub-computation that is deterministic and test that. In this library there are three
such — the solve, the live density, and the linear-Gaussian special case — and the
suite uses all three.
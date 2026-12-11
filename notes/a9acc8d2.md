+++
id = "a9acc8d2"
title = "What a NaN means in this library"
created = 2026-12-01T09:00:00Z
updated = 2026-12-01T09:00:00Z
tags = ["practice"]
aliases = []
+++
# What a NaN means in this library

A NaN in an iLQR-based model is almost never mysterious, and the library documents
every one of its sources in as many words. Four of them, in the order they bite.

**The regularized $Q_"uu"$ is not positive definite.** The Riccati pass takes a
Cholesky factor of $Q_"uu"^mu$, and

> a regularized `Q_uu` that is not positive definite gives a NaN Cholesky factor, and
> every quantity computed from it is NaN: a caller that damps retries with a larger
> `mu`.

With `Damping.Off` or a pinned strength that is so as soon as the model's $Q_"uu"$
is indefinite, and with the adaptive schedule only after every retry at the largest
strength — which raises `Quu could not be regularized` rather than returning NaN.
So a NaN from the *solve* means the loss curvature is not convex enough at the
current trajectory, and the fixes are a stronger prior, a better initialization, or
more damping ([[23284700|Damping finds the solution]]).

**The undamped $Q_"uu"$ is indefinite and the Laplace covariance asked for it.**
`Recognition.Iilqr.laplace ()` with no `~damping` is the undamped model, and its
documentation says the quiet part:

> `0.` is the undamped Laplace, which is NaN there.

The factor is NaN, so every draw and every density is NaN. This is the one NaN whose
fix is *by construction*: pass `~damping`, and accept that you now have the damped
model's Gaussian ([[5a5df375|The Laplace covariance is free]]).

**The initial state's precision is not positive definite.** The step-0 cost's
precision is the only regularizer of that block:

> `P` must be positive definite; otherwise the Cholesky factor is NaN and so is the
> mean. […] a free initial state whose local model is not strictly convex in `x_0`
> has no Gaussian here, and every quantity is NaN. Nothing is validated.

So a model whose `Initial.t` prior is too wide, or whose dynamics leaves the
trajectory uninformative about $x_0$, has no covariance for its initial state
([[480c7e07|The value Hessian at step zero]]).

**A prior's variance is not positive.** `Initial.make`, `Covariance.make`,
`Prior.Gaussian.make`, `Likelihood.Gaussian.make` and `Dynamics.Mgu.make` all raise
`Invalid_argument` on a non-positive variance, scale or `n` — at construction, not at
use. This is the one NaN the library prevents rather than documents, and it is why
[[e03f6bbb|shapes are checked, not typed]] stops at the constructor boundary.

Two habits follow. First, when a loss goes NaN, look at the *first* step it happens
at and at whether the solve reported its iteration count — a solve that stopped at
iteration 0 with a NaN cost is a different problem from one that ran to budget.
Second, `Rune.check_grads` turns a NaN gradient into a location: it perturbs one leaf
at a time, so the leaf that produces the NaN is named.

The library does not validate at the tensor level, deliberately: a check per Riccati
step would cost more than the step. What it does instead is document every NaN and
make the raise happen where the value is still a host number.
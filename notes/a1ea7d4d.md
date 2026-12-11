+++
id = "a1ea7d4d"
title = "The initial state is a latent"
created = 2026-12-01T09:00:00Z
updated = 2026-12-01T09:00:00Z
tags = ["model"]
aliases = []
+++
# The initial state is a latent

The 2022 paper fixes $x_0 = 0$ and lets $u_0$ act as an unscaled impulse that sets
$z_1$. That is a convention, not a discovery: it says the trial starts at the
origin of a coordinate system the model has no business choosing, and it hides the
one latent whose posterior is cheapest to get. The library as it stands infers
$x_0$.

$p(x_0) = "N"(mu_0, "diag"(sigma_0^2))$ is an
`Initial.t` — three host numbers, `n`, `mean` and `std`, because it is a
description and holds no tensor — whose parameters `Initial.init` draws as a mean
and log standard deviations, each $[n]$, learned like any other leaf.
`Model.make` takes it as `?initial_prior`, defaulting to $"N"(0, I_n)$.

The solve then runs with a free initial state, and the [[9824949e|encoder's cost]]
prices $x_0$ in its step-0 running loss:

```typst
l(x_0, u_0) = -log tilde(p)(u_0) - log p(x_0)
```

Because the local model is quadratic in $x_0$, the step in $x_0$ is the Newton one
and a single solve returns the *joint* mode $(x_0^star, u^star)$ — see
[[b2769b99|The mean of q is a mode, not a sample]]. An amortized encoder answers the same question differently, with bidirectional
recurrent cells ([[189d053a|Bidirectional encoders infer the initial state]]). The
marginal covariance of $x_0$ is available here for nothing: the Riccati pass's last carry is the value
Hessian $V_0$ at step 0, and

```typst
Sigma_(x_0) = exp(2 s) P^(-1), quad P = V_0
```

with $s$ the recognition's one learned log scale
([[480c7e07|The value Hessian at step zero is the initial state's precision]],
[[8a15572b|Curvature factors are stopped]]). `Recognition.Iilqr.posterior_initial` returns
the pair.

There is one failure mode and it is loud. The precision of the step-0 cost is the
*only* regularizer of that block: without a proper prior — or with one whose local
curvature is not positive definite — $V_0$ has a NaN Cholesky factor and every
quantity built from it is NaN, the mean and the gradient together
([[a9acc8d2|What a NaN means in this library]]).

Three of the test suite's checks exist for this feature alone: that the solve's
step-0 state really is the mode of the cost, that its gradient reaches the prior's
parameters, and that a model trained with it still trains.
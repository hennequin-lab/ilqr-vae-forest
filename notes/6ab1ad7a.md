+++
id = "6ab1ad7a"
title = "A truncated solve is a bias you can watch"
created = 2026-12-01T09:00:00Z
updated = 2026-12-01T09:00:00Z
tags = ["method"]
aliases = []
+++
# A truncated solve is a bias you can watch

A compiled training step runs a *known number* of iLQR iterations. Four is a normal
choice. That is not the exact posterior mean; it is the mean after four steps of a
Gauss–Newton iteration from a zero initial guess, and it is a biased estimate of
the mode.

What makes this bearable is that the bias is *monotone and observable*. The solve
reports how far it got: `Dilqr.Solver.t`'s `iters` field is a scalar tensor saying
how many iterations ran, and a batch spends the iterations of its slowest member
out of the budget. A solve whose line search buys no step is not a failure — it
stops and returns the trajectory it had — so an under-converged inference degrades
into "the mode moved less than it should have", never into an exception.

The knob is a value, not a mode of the library:

```ocaml
val adaptive : ?max_iter:int -> ?conv_threshold:float -> unit -> solve
val fixed
  :  ?alphas:float list
  -> ?damping:Dilqr.Damping.t
  -> ?c1:float
  -> ?conv_threshold:float
  -> iters:int
  -> unit
  -> solve
```

`Recognition.adaptive` stops on the solver's own test and runs eagerly — its
stopping rule reads scalars on the host, so it cannot be traced.
`Recognition.fixed ~iters` runs tensor-only control flow and compiles, including
its implicit gradient. `Recognition.default` is the adaptive solve, and a caller
that wants a compilable step passes `~solve:(Recognition.fixed ~iters:4 ())` to
`Elbo.loss`; `Elbo.loss_fixed` is that call with the count spelled out.

Three consequences to keep in mind when a fit looks wrong.

- **The gradient is the truncated one.** Differentiating four iterations is not the
  same as differentiating the fixed point; the implicit VJP is exact for the
  solution it is given, and a truncated solve's "solution" is not one. The bias is
  in the same direction as the residual.
- **A larger `iters` is a slower step, not a better one.** Cost is linear in the
  budget, and past a handful of iterations the mean has moved little on a
  well-conditioned model.
- **The initial guess carries no gradient.** `u_init` defaults to zeros and the
  idealized solve does not depend on it, so a bad guess costs iterations rather
  than entering the derivative ([[7dcc3592|The implicit derivative never unrolls
  the iterations]]).

The measurement is cheap: run the same trial at `iters` = 1, 2, 4, 8, 16 and watch
the cost fall. If it has not flattened by 8, the model is badly conditioned and
the fix is damping or a prior, not more iterations
([[23284700|Damping finds the solution]]).
+++
id = "e03f6bbb"
title = "Shapes are checked, not typed"
created = 2026-12-01T09:00:00Z
updated = 2026-12-01T09:00:00Z
tags = ["practice", "impl"]
aliases = []
+++
# Shapes are checked, not typed

A tensor of shape $[T; n_o]$ and a tensor of shape $[n_o; T]$ have the same type. So
the library cannot express most of its invariants in the type system, and instead
checks them — at the boundaries, where the check is cheap and the error is legible.

**At construction.** Every component constructor validates its dimensions and raises
`Invalid_argument` if one is not positive or a scale is not positive:
`Initial.make ~n`, `Covariance.make ~n ?sigma2`, `Prior.Gaussian.make ~m`,
`Likelihood.Gaussian.make ~n ~n_output`, `Dynamics.Mgu.make ~n ~m`,
`Recognition.fixed ~iters`, `Recognition.adaptive ?max_iter`,
`Elbo`'s sample count. A mis-specified model fails at the line that specifies it.

**At composition.** `Model.make` is the one place that knows several components have
to agree:

> `make` reads them from there and checks that the components agree with each other:
> their constructors take the dimensions separately, so a mismatch is a mistake the
> type system does not catch.

`Dynamics.make ~n:3` against `Likelihood.make ~n:4` type-checks perfectly and is
wrong, and `Model.make` is the only thing that notices
([[f8db7c68|The horizon belongs to the recognition]]).

**At use.** `Elbo.compute` raises if the data and the posterior shapes disagree or
if the sample batch is empty; `Elbo.log_prior` if $x_0$ and $u$ do not have the
shapes it documents; `Dilqr.Solver.solve_fixed` if the batch's leading axes differ
across the leaves of the parameters; `Ilqr_vae_mpi.step` if the data is not a
mini-batch of the model's shape or if the parameters do not pack to the same number
of values on every rank.

**Where they are not checked, and why.** `Lqr.initial_condition` says so explicitly:
*nothing is validated — `nominal` and `value_grad` must be `[n]` with the same batch
axes, and a prior `[n]` and `[n; n]` with those too*. It is on the inner loop of a
Riccati pass, so a check per call would cost more than the call. The same is true of
every function in `Lqr`: they are tensor code, batch-correct as they stand, and the
contract is in the documentation.

The consequence for a reader is that **the documentation of a shape is a
specification**, not a comment. Three axes in this library are load-bearing and easy
to transpose: the horizon leads the trial axes in a per-trial tensor but *follows*
them in a batched one; the sample axis goes after the horizon; and `Lqr.Rows`'
fields carry the horizon as their leading axis while `Density`'s covariance carries
the batch's
([[7c5bc43c|The bound is a Monte-Carlo average]] has the table).

`test_shape_errors` is the suite's answer to all of this: it drives each documented
`Invalid_argument` and asserts that it fires, so that a future refactor which drops a
check fails a test rather than producing a wrong number.
+++
id = "index"
title = "Map of the iLQR-VAE forest"
created = 2026-12-01T09:00:00Z
updated = 2026-12-01T09:00:00Z
tags = ["meta"]
aliases = ["index", "forest map", "start here"]
+++
# Map of the iLQR-VAE forest

> ### The paper
>
> **Marine Schimel, Ta-Chu Kao, Kristopher T. Jensen and Guillaume Hennequin.**
> **[iLQR-VAE: control-based learning of input-driven dynamics with applications to
> neural data](https://cbl.eng.cam.ac.uk/hennequin/publications/schimel-iclr-2022)**.
> ICLR 2022 — **oral**.
>
> [OpenReview](https://openreview.net/forum?id=wRODLDHaAiW) ·
> [lab page](https://cbl.eng.cam.ac.uk/hennequin/publications/schimel-iclr-2022)
>
> These notes are a reading of one implementation of that method:
> [`murder/packages/ilqr-vae`](https://github.com/hennequin-lab/murder/tree/main/packages/ilqr-vae),
> with [`dilqr`](https://github.com/hennequin-lab/dilqr-raven) as the solver beneath it.

These notes are a working map of **control-based inference for input-driven
dynamical systems** as it is actually implemented: the generative model, the bound,
the encoder that turns inference into an optimal control problem, the Riccati
machinery that solves it and differentiates it, the covariance families that come
out the other end, and the OCaml that holds them together. Every note is atomic; the
links are the argument.

An iLQR-VAE fits a latent dynamical system to a time series by variational
inference where the *encoder is an iLQR solver*. The mean of the recognition
distribution is not a network's output — it is the solution of a finite-horizon
control problem whose cost is the negative log joint of the data under the model's
priors, and the gradient that shapes the dynamics is the derivative of that solve
taken implicitly, through the KKT system rather than through the iterations. The
method fits in [[61e1b8fd|one page]].

## The eleven trails

| trail | start here | what it gives you |
| --- | --- | --- |
| The generative model | [[6e95116c|Inputs drive the state]] | the index shift, the four latents, why inputs not noise |
| The method | [[61e1b8fd|iLQR-VAE in one page]] | the cost, the mode, the truncation |
| The objective | [[0402260c|The ELBO in one page]] | the Monte-Carlo bound, sticking the landing, $β$ |
| The Riccati machinery | [[a81a0e7b|One iLQR iteration is one LQR problem]] | the tape, the two halves, the implicit VJP |
| The covariance of $q$ | [[2a66a9b5|A design choice]] | Kronecker, Laplace, the innovations |
| Dynamics, priors, likelihoods | [[ef1762d0|Four dynamics, one forward map]] | the cells, the sparse priors, the readouts |
| The LFADS recognition | [[a3726c66|The LFADS recognition]] | the amortized baseline, and what it shares |
| The implementation | [[520a3ccb|A model is a value, not a functor]] | descriptions, structures, scans, compilation |
| Training over MPI | [[deb98eab|Splitting the trials]] | the split, the reduction, the root-only update |
| Practice | [[2006c2d2|Two checks that the encoder is right]] | optimality tests, live densities, NaNs |
| Map and notation | [[8dd48335|Notation of the forest]] | every symbol and its OCaml name |

If you would rather be told in which order to read, take one of the
[[1470c416|four reading paths]]; if you want the flat list,
[[003c0eeb|the index of all notes]] lists everything by trail.

## The five ideas worth carrying away

1. **Inference is an optimal control problem**
   ([[9824949e|The encoder's cost is the negative log joint]]). "What inputs would
   have driven this system to produce this record?" is a control problem with a
   known algorithm, which is the whole lever the method pulls on.
2. **One iteration is one quadratic problem**
   ([[a81a0e7b|One iLQR iteration is one LQR problem]]), and a Riccati backward pass
   solves it exactly. The nonlinearity is handled by iterating, not by
   differentiating.
3. **The backward pass has two halves, and only one depends on the data**
   ([[758ad837|The Riccati backward pass has two halves]]). The curvature half is
   shared by the primal solve and by every tangent of it, which is what makes the
   derivative cheap.
4. **The derivative is implicit**
   ([[7dcc3592|The implicit derivative never unrolls the iterations]]). Differentiating
   the argmin through the KKT system costs one pass over the horizon, independent of
   the iteration budget, and needs no tape.
5. **The solve leaves a covariance behind**
   ([[5a5df375|The Laplace covariance is free]]). The factors of a Gaussian over the
   whole latent trajectory are the ones the Riccati pass computes anyway, and on a
   linear-Gaussian model ([[bb101453|it is the exact posterior]]).

## Provenance

The method, its experiments and its title are Schimel, Kao, Jensen & Hennequin,
*[iLQR-VAE: control-based learning of input-driven dynamics with applications to
neural data](https://cbl.eng.cam.ac.uk/hennequin/publications/schimel-iclr-2022)*,
[ICLR 2022 (oral)](https://openreview.net/forum?id=wRODLDHaAiW). Three of its claims
are load-bearing for these notes and are worth stating: that the recognition model is
*naturally tied to the generative model*, which is why the encoder adds so few free
parameters; that differentiating through the iLQR solve is what makes it trainable,
which is the implicit derivative; and that an optimization-based encoder infers on
heterogeneous trials of varying lengths, which an encoder RNN trained at a fixed
length cannot.

The other references are for pieces the implementation draws on rather than for the
method: the amortized recognition it is compared against is Pandarinath et al. (2018);
the minimal gated unit is Heck & Salem (2017); the path-derivative estimator is
Roeder, Wu & Duvenaud (2017); the KL warm-up is Bowman et al. (2016).

The code the notes describe is `murder/packages/ilqr-vae` in the
[`murder`](https://github.com/hennequin-lab/murder) monorepo, on the
[Raven](https://github.com/raven-ml/raven) stack — `nx` tensors, `rune`
transformations — with [`dilqr`](https://github.com/hennequin-lab/dilqr-raven) as the
inference engine. The code samples are snippets of that library's interfaces and of
its README, and the block-quoted prose is the library's own documentation. There is
no Python here.
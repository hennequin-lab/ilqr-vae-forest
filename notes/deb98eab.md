+++
id = "deb98eab"
title = "Training over MPI splits the trials"
created = 2026-12-01T09:00:00Z
updated = 2026-12-01T09:00:00Z
tags = ["mpi"]
aliases = []
+++
# Training over MPI splits the trials

A training step estimates the bound on a mini-batch, differentiates it, and updates
the parameters. Every trial's bound is independent of every other trial's, so the
estimate splits over the cores of a cluster:

```text
rank 0          rank 1          rank 2
trials 0-1      trials 2-3      trials 4
    |               |               |
loss, grad      loss, grad      loss, grad
    \_______________|_______________/
                    |
           sum over the ranks      (MPI reduction)
                    |
       mean over the mini-batch
                    |
           update (root only)
                    |
      broadcast of the parameters  (MPI)
```

`Ilqr_vae_mpi` is three functions over that picture. `make model ~iters ~n_samples
()` compiles the single-trial objective *per process* — one trial, not a
mini-batch, so one driver serves every split of a batch and every batch of the
model's shape. `step` runs one distributed step. `run` loops, taking `~steps`,
`~key`, `~data:(fun i -> …)`, `?beta:(fun i -> …)` and `~report`.

**The split does not change the estimate**, and the argument is three sentences
long. The step's key is split into one subkey per trial, exactly as a batched
`Elbo.loss_fixed` splits it, and each rank estimates the bound of its own trials at
their subkeys. The ranks' gradients are summed and divided by the number of trials in
the mini-batch, so the result is the gradient of the batch's mean bound however the
batch was split:

> a run with four ranks and a run with one compute the same numbers, up to
> floating-point summation order. What changes with the rank count is the wall-clock
> time, not the estimate.

That is a property of the *key splitting*, not of MPI, and it is inherited from
[[17dc4e28|the mini-batch being an argument]] and split per trial there.

`partition ~ranks ~trials ~rank` is the split itself: contiguous blocks in rank
order, the first `trials mod ranks` ranks taking one more trial when the batch does
not divide evenly, and a rank owning nothing when there are more ranks than trials.
The ranges cover $0 … "trials" - 1$ exactly once, which is what makes the
distributed estimate the batch's own. It is also the function a data pipeline calls
to read only the trials its rank needs, rather than the whole batch.

Two deployment notes. Every rank holds the whole mini-batch and slices its share, so
`data` must be the same tensor on every rank. And `~beta` is called on every rank and
must give the same value, which is why a [[161268a2|KL warm-up]] is expressible here
at all: the schedule is a function of the step index, and the step index is the same
everywhere.

The sublibrary needs the `mpi` opam package and an MPI implementation on the machine.
A program run without a launcher is a world of one rank, so the same executable
trains on a laptop; [[b9dfb04e|The update runs on the root only]] is the part that
becomes trivial at that size.
+++
id = "b9dfb04e"
title = "The update runs on the root only"
created = 2026-12-01T09:00:00Z
updated = 2026-12-01T09:00:00Z
tags = ["mpi"]
aliases = []
+++
# The update runs on the root only

Of the three things a distributed training step does, one of them is deliberately
not distributed:

```ocaml
val step
  :  t
  -> Model.params
  -> key:'s Nx.Rng.key
  -> ?beta:('w, 's) value
  -> data:('w, 's) value
  -> (Model.params -> Model.params -> Model.params)   (* update *)
  -> Model.params * float
```

> `update params grads` is called on the root only, with the parameters and the
> mini-batch's mean gradient, and returns the new parameters. It must keep the
> model's structure, dtypes and shapes; it is free to keep state between calls,
> which is then root state, since it is not called anywhere else.

The reason is optimizers with state. Adam's moment estimates, a learning-rate
schedule with a step counter, a gradient clipper that remembers the last norm — all
of them are state that must exist once. Running the update on every rank would give
$R$ copies of it that disagree, or $R$ copies that agree only because the operation
happens to be deterministic. Running it on the root and broadcasting gives one copy
by construction:

> the new parameters are broadcast, so every rank returns from a step holding the
> same value. An optimizer that keeps state — Adam's moment estimates, say —
> therefore keeps it on the root only, and a non-root process never reads its own
> copy.

The broadcast's granularity is the one sharp edge, and the interface names it:

> the exchange carries the float leaves; a leaf that cannot carry a gradient — an
> integer counter, a key — is not sent and keeps the value each rank had.

So a stateful optimizer's state must live in the *parameters*, as float leaves of
the structure `Model.structure` describes, or on the root outside them where every
rank can reach it through `rank` and `is_root`. An integer counter in the parameter
tree would silently diverge: each rank would keep its own.

Which is what `rank`, `size` and `is_root` are for — they say where a call is
running, and a report belongs behind `is_root`:

```ocaml
if is_root driver then Printf.printf "final loss %.4f\n%!" losses.(1999)
```

`run`'s `~report` is already called on the root after each step, so the common case
needs no guard. The losses it returns are identical on every rank, and so is the
returned parameter record, because the broadcast happened.

Two failure modes the signature prevents rather than documents. `update` changing
the structure raises `Invalid_argument`, because a structure that differs between
ranks cannot be broadcast; and parameters that do not pack to the same number of
values on every rank raise too. Both would otherwise be a hang.

Read with [[deb98eab|Training over MPI splits the trials]], which is the half that
*is* distributed.
# iLQR-VAE — a forest of control-based inference

> **Marine Schimel, Ta-Chu Kao, Kristopher T. Jensen and Guillaume Hennequin.**
> **[iLQR-VAE: control-based learning of input-driven dynamics with applications to
> neural data](https://cbl.eng.cam.ac.uk/hennequin/publications/schimel-iclr-2022)**.
> ICLR 2022 — **oral**.
> [OpenReview](https://openreview.net/forum?id=wRODLDHaAiW)

An [EG](https://github.com/hennequin-lab/eg) vault of 58 densely inter-linked atomic
notes on the maths and practice of
[`ilqr-vae`](https://github.com/hennequin-lab/murder/tree/main/packages/ilqr-vae) in
the [`murder`](https://github.com/hennequin-lab/murder) monorepo, with
[`dilqr`](https://github.com/hennequin-lab/dilqr-raven) as the inference engine
underneath.

An iLQR-VAE fits an input-driven latent dynamical system to a time series by
variational inference where the **encoder is an optimal control solver**: the mean
of the recognition distribution is the solution of a finite-horizon control problem
whose cost is the negative log joint of the data under the model's priors, and the
gradient that shapes the dynamics is the derivative of that solve taken implicitly,
through the KKT system rather than through the iterations. The vault explains why
that is a good idea, how one iLQR iteration solves the resulting quadratic problem,
how its derivative costs one pass, what covariance the solve leaves behind, and how
the OCaml is put together. The code samples are snippets of the library's `.mli`
files and of its README, and the block-quoted prose is the library's own
documentation. There is no Python in the vault.

Published at <https://hennequin-lab.github.io/ilqr-vae-forest/>.

## Usage

Preview the vault with live rebuilds:

```sh
eg serve --vault .
```

or validate and build the static site:

```sh
eg check --vault .
eg build --vault .
```

Start at **Map of the iLQR-VAE forest** (`index`), follow
**iLQR-VAE in one page** (`61e1b8fd`) for the method, or take one of the
**Four reading paths through the forest** (`1470c416`).

## Shape of the forest

One map, one index of all notes, one reading-paths note and one notation note, and
eight trails:

| trail | tag | trailhead |
| --- | --- | --- |
| the generative model | `model` | `Inputs drive the state; the state emits the observation` (`6e95116c`) |
| the method | `method` | `iLQR-VAE in one page` (`61e1b8fd`) |
| the objective | `elbo` | `The ELBO in one page` (`0402260c`) |
| the Riccati machinery | `lqr` | `One iLQR iteration is one LQR problem` (`a81a0e7b`) |
| the covariance of $q$ | `covariance` | `The covariance of q is a design choice` (`2a66a9b5`) |
| dynamics, priors, likelihoods | `components` | `Four dynamics, one forward map` (`ef1762d0`) |
| the LFADS recognition | `lfads` | `The LFADS recognition` (`a3726c66`) |
| the implementation | `impl` | `A model is a value, not a functor` (`520a3ccb`) |
| training over MPI | `mpi` | `Training over MPI splits the trials` (`deb98eab`) |
| practice | `practice` | `Two checks that the encoder is right` (`2006c2d2`) |

58 notes, 351 wikilinks, 0 broken links and 0 orphans. Every note links to at least
three others and 55 of the 58 link outside their own trail.

## Publishing

<https://hennequin-lab.github.io/ilqr-vae-forest/> is a GitHub Pages project site
served under `/ilqr-vae-forest/`. `.eg/config.toml` sets `base_url =
"/ilqr-vae-forest/"`, which `eg build` uses for all internal URLs, and on every push
to `main` `.github/workflows/pages.yml` deploys the committed `site/` directory.

## Provenance

The method and its experiments are Schimel, Kao, Jensen & Hennequin,
*[iLQR-VAE: control-based learning of input-driven dynamics with applications to
neural data](https://cbl.eng.cam.ac.uk/hennequin/publications/schimel-iclr-2022)*,
[ICLR 2022 (oral)](https://openreview.net/forum?id=wRODLDHaAiW). The other references
are for pieces the implementation draws on: the amortized recognition it is compared
against is Pandarinath et al. (2018); the minimal gated unit is Heck & Salem (2017);
the path-derivative estimator is Roeder, Wu & Duvenaud (2017); the KL warm-up is
Bowman et al. (2016).
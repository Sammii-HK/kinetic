# Contributing to Kinetic

Thanks for helping. Bug reports, fixes and new motion studies are all welcome.

## Reporting a bug

[Open an issue](https://github.com/Sammii-HK/kinetic/issues) with what you did, what you expected and what happened. Name the study, your browser and whether reduced motion was on.

## Set up

You need Node.js 23.6 or newer and pnpm.

```bash
git clone https://github.com/Sammii-HK/kinetic.git
cd kinetic
pnpm install
pnpm dev
```

For a pull request, fork the repository first and clone your fork.

## Adding a study

1. Add a component to `app/components/`. It should fill its stage, which is 340px tall on wider screens and 360px on small ones.
2. Add an entry to `app/lib/catalogue.ts` with an `id`, `title`, `description` and `category`.
3. Add the component to the `previews` array in `app/page.tsx` **at the same position**. The two lists are matched by index, so a mismatch puts a preview under the wrong title.

## Before you open a pull request

```bash
pnpm test
pnpm typecheck
pnpm build
```

- Keep each pull request to one change, and say why it is needed.
- Check keyboard use, a narrow screen, both colour schemes and reduced motion.
- UI icons come from `lucide-react`. `pnpm lint` rejects typed symbols, emoji and other icon libraries.
- Morphing shapes must keep the same path commands. `tests/shapes.test.ts` checks this.
- Write interface copy and documentation in UK English.
- If a change alters what the README images show, update them in `docs/media/`.

## Licence

By contributing, you agree that your contribution is licensed under the [MIT licence](LICENSE).

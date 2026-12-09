# Kiro Labs

Hands-on get-started labs for [Kiro](https://kiro.dev), published as a static GitHub Pages site. Pick a track (IDE, CLI, Specs & Steering, Hooks & MCP), follow a learning path, and tick checkpoints as you go. Progress and your track choice are stored in your browser's localStorage.

Live site: https://roshnikasliwal.github.io/Kiro-Labs/

## Run locally

Needs Node.js 18+ and Python 3.

```bash
python3 -m http.server -d docs 8000   # open http://localhost:8000
npm run validate                      # check labs.json and lab markdown
npm test                              # unit tests for docs/assets/lib.js
```

## Add a lab

1. Create `docs/data/labs/<id>.md`, for example `10-my-lab.md`. Include the headings `Checkpoint`, `Clean up`, and `Troubleshooting`.
2. Show content for one track only by wrapping it in a block:

   ```text
   ::: track-cli
   Steps for the CLI.
   :::
   ```

   Track ids are `ide`, `cli`, `specs`, and `hooks-mcp`. Write checkpoints as `- [ ] ...`.
3. Add an entry to `labs` in `docs/data/labs.json` with `id`, `title`, `summary`, and `minutes`.
4. Add the id to the `labs` list of any path in `paths` that should include it.
5. Run `npm run validate && npm test`.

Avoid em dashes in content; the validator rejects them.

## Posts

Posts are short dated Kiro tips listed at `docs/posts.html`. There is one post per day from 2026-10-01 to 2027-04-30, so every full week has 7.

1. Create `docs/data/posts/<id>.md` where `<id>` is `<date>-<slug>`.
2. Add `{ "id", "date", "title", "summary" }` to `docs/data/posts.json`.
3. Run `npm run validate && npm test`. The validator checks that each post has a file and a valid date, and that every day in the range has exactly one post.

## Enable GitHub Pages

1. Push the branch and merge it into `main`.
2. In the repository, go to Settings > Pages.
3. Under Build and deployment, choose Deploy from a branch, select `main` and the `/docs` folder, then save.

The site uses relative URLs, so it works under the `/Kiro-Labs/` subpath. `docs/.nojekyll` disables Jekyll processing.

## License

See [LICENSE](LICENSE).

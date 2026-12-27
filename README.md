# Quantum XOX

A quantum tic-tac-toe game that runs entirely in the browser. It has three modes:

- **Classic** (`classic.html`)
- **Quantum** (`quantum.html`)
- **Tournament** (`tournament.html`): a 4-game series with a running score

`index.html` is the menu that links to the modes.

## Quick start (no installation needed)

The game is already built, so you do not need to install anything.

1. Download or unzip the project folder.
2. Open `index.html` in a modern browser (Chrome, Firefox or Edge) by double-clicking it.
3. Choose a mode from the menu and play.

It runs offline, with no server. If something does not load, press `F12` and check the Console tab for errors.

## Project layout

```
index.html, classic.html, quantum.html, tournament.html
css/                     styles (base, layout, menu, one per mode)
js/
  shared/quantum-game.js   the game engine used by every mode
  i18n/                    translations and language switching
  classic/main.js          entry file for Classic
  quantum/main.js          entry file for Quantum
  tournament/main.js       entry file for Tournament
  menu/main.js             entry file for the menu page
```

Each page loads one `bundle.js`, which is built from that page's `main.js` plus everything it imports.

## Modifying the game: requirements

Only needed if you want to change the source code. Playing the game needs none of this.

- [Node.js](https://nodejs.org) (LTS) to build the bundles

## Modifying the game: build

Run this from the folder that contains `index.html`:

```
npx esbuild js/menu/main.js js/classic/main.js js/quantum/main.js js/tournament/main.js --bundle --format=iife --outdir=js --outbase=js "--entry-names=[dir]/bundle"
```

This creates `js/menu/bundle.js`, `js/classic/bundle.js`, `js/quantum/bundle.js` and `js/tournament/bundle.js`.

- Rebuild after every change to any JS file. A change to `shared/quantum-game.js` or `i18n/` affects all four bundles.
- Add `--watch` to the end of the command to rebuild automatically on save.

Each HTML page must load its bundle as a normal script, with `defer`:

```html
<script src="js/classic/bundle.js" defer></script>
```

(Use the matching path for `quantum`, `tournament` and `menu`.)

## Scoring rules

| Result                                                           | Points                            |
| ---------------------------------------------------------------- | --------------------------------- |
| Single winner                                                    | 3 for the winner, 0 for the loser |
| Draw                                                             | 1 each                            |
| Quantum draw (both players complete a line in the same collapse) | 2 each                            |
| Quantum draw right after another quantum draw (Tournament only)  | 1 each                            |

## Troubleshooting

- **`Cannot GET /...` or a blank page:** a link or bookmark still points to an old file name. Check the links in the HTML files.
- **Nothing happens when the page loads:** the console usually shows the cause. Check that the page loads `bundle.js` with `defer` and that the bundle was rebuilt.
- **Changes don't show up:** rebuild, then refresh with `Ctrl+F5`.
- **`npx` is not recognized:** install Node.js and restart VS Code.

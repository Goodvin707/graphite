# Strand

A free local vault for notes, with a graph of the links between them. It runs in the browser on its own: no account, no subscription, and the text is not sent to a server.

<img width="2183" height="1245" alt="image" src="https://github.com/user-attachments/assets/70b40092-c110-41c0-bf25-f85198ce5e38" />

<img width="2199" height="1251" alt="image" src="https://github.com/user-attachments/assets/529d91dc-c02c-49f9-81df-1272bc7de02c" />


A note is Markdown. The phrase `[[Another note]]` becomes an edge on the graph. A `#tag` gathers a topic. If a link points at nothing, the graph shows a ghost: a circle for a note that does not exist yet.

## How to use it

- **Whole graph** shows the vault. Node size follows the number of links. Color follows the folder.
- Hover a node and its neighbors light up. Double-click opens the note. The mouse wheel zooms, dragging the background moves the canvas, and dragging a node pins it.
- **Around this note** keeps only the neighborhood of the open note. Depth 1, 2, or 3.
- Graph settings can hide orphans, hide ghosts, show tags as their own nodes, recolor by tag, and download a picture.
- Search in the header filters the list and dims everything on the graph that did not match.
- Data lives in this browser's `localStorage`. The menu at the top right exports and imports JSON.

The first open loads the Workshop sample: a garden, books, people, and a note-taking method, so the graph is already alive. You can replace it with an empty vault.

Keys: `Ctrl`/`⌘` `K` searches, `Ctrl`/`⌘` `N` makes a note, `Ctrl`/`⌘` `Shift` `G` switches between the graph and the text.

## What you need to run it

The same on Windows, Linux, and macOS:

- **Node.js 22 or newer**, and **npm**, which is installed with it. The site itself opens on Node.js 20.9, but `npm test` reads TypeScript with Node's built-in tools and therefore needs 22.6 or newer.
- A current browser: Chrome, Firefox, Safari, or Edge. There is no separate database, account, or key. Notes stay in this browser's `localStorage`.
- A free port **4731**. If it is taken, the server does not start. The port is set in the `dev` and `start` scripts in `package.json`.

A C++ compiler, Python, and Git are not required to run it. Git is only needed to clone the repository.

Check after installing, in a new terminal window:

```bash
node -v
npm -v
```

`node -v` should show `v22` or higher.

### Windows

1. Download the LTS installer from [nodejs.org](https://nodejs.org) and leave the option that adds Node to `PATH` enabled. Or, in PowerShell:

```powershell
winget install OpenJS.NodeJS.LTS
```

2. Close the terminal and open it again, or `node` and `npm` will not be found.
3. Go to the project directory and run it with the commands in the section below. PowerShell, cmd, and Windows Terminal all work.

### Linux

The `nodejs` package from a distribution repository is often older than this needs. If `node -v` is below 22, that install will not do.

Install Node.js 22 LTS from [nodejs.org](https://nodejs.org) (the Linux section) or through a version manager, [nvm](https://github.com/nvm-sh/nvm) or [fnm](https://github.com/Schniz/fnm). After installing, open a new terminal and check `node -v` again.

### macOS

Download the LTS installer from [nodejs.org](https://nodejs.org) or, if Homebrew is installed:

```bash
brew install node
```

Close the terminal and open it again, then check `node -v`.

## Run

In the project directory:

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:4731](http://127.0.0.1:4731). Stop the server with `Ctrl+C` in the same terminal.

A build for an ordinary run, without the development mode:

```bash
npm run build
npm start
```

The address is the same. Checks:

```bash
npm test
npm run lint
```

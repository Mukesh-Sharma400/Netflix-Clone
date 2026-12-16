# Netflix Clone

![Netflix Clone](./thumbnail.png)

An unofficial copy of the Netflix design, made to practise HTML, CSS and JavaScript. It is not connected to Netflix, has no accounts and never asks for an email or password.

**Live demo:** https://mukesh-sharma400.github.io/Netflix-Clone/

## Features

- Landing page, browse page and trailer page that work on phones, tablets and computers
- 160 films and series in rows, with details for each title
- Search by title, genre, type or year
- My List, saved in your own browser
- Works with a keyboard, and keeps videos still for people who prefer less motion

## Getting Started

There is nothing to install or build.

1. Clone the repository:

   ```bash
   git clone https://github.com/Mukesh-Sharma400/Netflix-Clone.git
   ```

2. Open the folder in VS Code and start the Live Server extension.

## Files

| File                              | What it does                                     |
| --------------------------------- | ------------------------------------------------ |
| `index.html`, `landing.css`       | Landing page                                     |
| `signin.html`                     | Explains that this is a demo; there is no form   |
| `moviezone.html`, `moviezone.css` | Browse page                                      |
| `moviezone.js`                    | Rows, search, details and My List                |
| `movies.js`                       | The list of titles: edit this to add or change one |
| `trailer.html`                    | Endgame trailer, played from YouTube             |
| `style.css`                       | Styles shared by every page                      |

To add a title, put its picture (about 560px wide) in `assets/posters`, named after its `id`, and add a line to `movies.js`.

## Credits

Netflix and all film and series names, pictures and logos belong to their owners.

## Author

Designed and developed by [Mukesh Sharma](https://mukesh-sharma.vercel.app/).

# ChemEng 3D Atomic & Periodic Explorer

ChemEng 3D is an interactive chemistry learning app for exploring atomic structure, periodic trends, element appearances, and chemical reactions. It runs directly in a modern browser and is built with plain HTML, CSS, and JavaScript.

## Run locally

Open `index.html` in a modern browser. The app uses plain HTML, CSS, and JavaScript and has no build step or package installation.

## What you can explore

- **3D atom viewer:** Select any element, rotate the atom, pause its spin, and inspect its electron shells and nucleus breakdown.
- **118 element periodic table:** Search and filter by state, open element details, and edit table values. Table edits are saved in the browser's local storage.
- **Element specimens:** View a specimen image for every element. Four elements use the included JPG images; the remaining specimens are local SVG illustrations.
- **Reaction lab:** Choose elements and view products for combinations represented in the built-in reaction data.
- **Berzelius beaker:** Adjust temperature in kelvins and see the modeled product state for reactions with transition temperatures defined in the app.
- **Language support:** Switch among the interface's available translations.

## Using the app

1. Open `index.html` in a current browser.
2. Use the navigation buttons to move between elements or open the periodic table and reaction lab.
3. In the periodic table, turn on **Edit table** and select an element to change its properties. Wavelength and photon energy fields calculate from each other using `E (eV) = 1239.842 / wavelength (nm)`.
4. In the reaction lab, choose two substances and mix them. Adjust the temperature slider to explore modeled product states.

This is an educational visualization. Reaction products and phase changes depend on the data included in this project; combinations or transition temperatures absent from that data are shown as unavailable.

## Project files

- `index.html` — app structure
- `styles.css` — layout and visual design
- `app.js` — interaction and rendering logic
- `elements.js` — periodic table data
- `reactions.js` — modeled reaction data
- `element-visuals.js` — specimen image selection and fallback generation
- `assets/elements/` — element specimen images

## License

This project is released under the MIT License. See [LICENSE](LICENSE).

# RR Creations website

Handmade beadwork website built with plain HTML, CSS and JavaScript (no frameworks).

## Files
- `index.html`  - the page content (sections: Home, About, Collection, How to order, Contact)
- `css/style.css` - all the styling. Colours are the variables at the top (`:root`).
- `js/script.js` - menu button, gallery filter, photo viewer, enquiry form
- `images/` - all photos used on the site

## Easy edits
- **WhatsApp / phone number:** open `js/script.js`, change `PHONE_NUMBER` (country code first, no + or spaces, e.g. `919876543210`). This one line powers the WhatsApp button, the Call button and the form.
- **Colours:** change the values under `:root` in `css/style.css`.
- **Text:** edit the words inside the tags in `index.html`.
- **Add a photo:** put it in `images/`, copy one `<figure class="piece" ...>` block in `index.html`, change the file name, the `alt` text and `data-category` (keychains, vases, coasters, motifs or more).

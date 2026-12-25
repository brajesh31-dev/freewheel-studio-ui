# Architecture
Every component is an independent form-associated custom element with a canonical value and local visual state. The gallery catalogue identifies components by unique slug, category and description; the currently visible page imports only its modules. All standalone pages import exactly the same module. Asset URLs resolve relative to import.meta.url, not a CDN. JavaScript and CSS are independent files; no framework runtime.

    Native input → canonical state → visual mechanism → output / FormData

The release includes individual packages and one umbrella exposing independent entry points.

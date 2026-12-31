// Demo pages live in docs/gfx3/: point the library to media/ at the project root.
window.TG_MEDIA = new Proxy({}, { get: function (_, path) { return '../../media/' + path; } });

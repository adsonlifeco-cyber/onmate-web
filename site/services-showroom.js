const library = document.querySelector('.service-library');
const room = document.querySelector('.film-room');
if (library && room) {
  import('/identity/directory.js').then(({mountDirectory}) => mountDirectory(library, room, {}));
}

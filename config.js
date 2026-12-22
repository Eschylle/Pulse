/*
  PULSE SETTINGS — the only file you need to edit.

  What this file does: tells the app which Google sign-in key to use, so it can save your
  boards to your own Google Drive. The key (a "Client ID") is not a password: Google designs it
  to be public, and it only works from your own web address and for the Google accounts you allow.
  How to get your Client ID: README.md, Part 2.
*/
window.PULSE_CONFIG = {
  // Paste your Client ID between the quotes. It ends in .apps.googleusercontent.com
  googleClientId: '916066090223-ar943hd3car3eu7kq5ocd0i27sja87o8.apps.googleusercontent.com',

  // Optional: the name of the file Pulse keeps in your Google Drive. Don't rename the file in Drive.
  fileName: 'Pulse data.json',

  // Optional: how often (in seconds) Pulse checks Drive for changes made on your other devices.
  pollSeconds: 10
};

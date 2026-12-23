// The item server. Empty: every player keeps his own books in his browser (fine among friends, but not proof against somebody who
// changes the game's code, and "Exist" only counts the players you have met).
// With a server every item, Amber, trade and mutation is decided there. How to set it up stands at the top of GORA_SERVER.sql. Then fill in these two:
(globalThis.V || (globalThis.V = {})).SERVER = {
  url: '',   // your Project URL, like https://abcdefghijklmnop.supabase.co
  key: '',   // your publishable key, sb_publishable_... (never the secret one)
};

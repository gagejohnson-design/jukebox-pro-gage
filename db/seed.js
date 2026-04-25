import db from "#db/client";

import { createPlaylist } from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { createTrack } from "#db/queries/tracks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const users = [];
  for (let i = 1; i <= 2; i++) {
    const user = await createUser("user" + i, "password" + i);
    users.push(user);
  }

  for (let i = 1; i <= 20; i++) {
    const owner = users[i % users.length];
    await createPlaylist(
      "Playlist " + i,
      "lorem ipsum playlist description",
      owner.id,
    );
    await createTrack("Track " + i, i * 50000);
  }

  for (let trackId = 1; trackId <= 5; trackId++) {
    await createPlaylistTrack(1, trackId);
    await createPlaylistTrack(2, trackId);
  }
}

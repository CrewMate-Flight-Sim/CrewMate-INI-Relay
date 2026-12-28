# Contributing to CrewMate INI Relay

Read the [README](README.md) first, especially the [list of variables](README.md#variables). The apps depend on it, so your change has to keep it working.

Every aircraft uses the same relay. If something is different on one aircraft, such as its flap settings or Takeoff Plan fields, handle it in that aircraft's app.

## Build

1. Install Node.js 20.11 or newer, and the MSFS 2024 SDK **with its samples**. The build uses the tablet API in `Samples/DevmodeProjects/EFB`. Set `MSFS_SDK` to the 2024 SDK's folder, or the build looks in `C:\MSFS 2024 SDK`.
2. Run:

```powershell
npm install
npm run check
npm run build
```

You'll find the package folder in `dist/crewmate-fms-relay`, with the zip for users, `crewmate-fms-relay-<version>.zip`, next to it.

## Test

1. Close MSFS and copy `dist/crewmate-fms-relay` into your Community folder. If you replace it while MSFS is running, the sim drops the add-on until you restart.
2. Start MSFS, load the aircraft and open **CrewMate Relay** on the MSFS tablet to see the values it reads.
3. Run the aircraft's CrewMate app and check that the Takeoff Plan matches the FMS.

## Adding an aircraft

1. Enter takeoff data in the FMS and compare every value with the relay's tablet page.
2. Do the same for each flap setting, thrust mode, packs option and anti ice option, and for an L, C or R runway. Check that the codes mean what the README says.
3. Add the aircraft to the table in the README.
4. In the aircraft's app, read the variables and fill the plan. You can follow how [CrewMate A350](https://github.com/CrewMate-Flight-Sim/CrewMateA350) does it.

If a code means something else on that aircraft, leave its meaning alone, because the other aircraft rely on it.

## Releasing (repo owners)

1. Raise `version` in `package.json` and put that version on the `[Unreleased]` section in `CHANGELOG.md`. If you added a variable or code, raise `CONTRACT_VERSION` in `src/relay.js` too.
2. Build the zip and test it in the sim.
3. Create the release `vX.Y.Z` and attach the zip and `SHA256SUMS` from `dist`. Never replace the files of a release: the apps download them by version and check them against `SHA256SUMS`.
4. In each app, raise `relay.version` when that app is ready for the new version.

Keep the package folder name `crewmate-fms-relay`, so a new version replaces the old one.

# Contributing to CrewMate INI Relay

Read the [README](README.md) first: it holds the contract every change must keep.

The relay stays the same for every aircraft. Anything that differs between aircraft, such as valid flap settings or Takeoff Plan fields, belongs in that aircraft's app.

## Build

1. Install Node.js 20.11 or newer, and the MSFS 2024 SDK **with its samples**. The build uses the tablet API in `Samples/DevmodeProjects/EFB`. `MSFS_SDK` must point to the 2024 SDK; without it, the build looks in `C:\MSFS 2024 SDK`.
2. Run:

```powershell
npm install
npm run check
npm run build
```

This creates the package folder `dist/crewmate-fms-relay` and the zip for users, `crewmate-fms-relay-<version>.zip`, next to it.

## Test

1. Close MSFS and copy `dist/crewmate-fms-relay` into your Community folder. Replacing the package while MSFS runs makes the sim drop it until the next restart.
2. Start MSFS, load the aircraft and open **CrewMate Relay** on the MSFS tablet. It shows the values it reads.
3. Run the aircraft's CrewMate app and check that the Takeoff Plan matches the FMS.

## Adding an aircraft

1. Enter takeoff data in the FMS and compare every value with the relay's tablet page.
2. Repeat with each flap setting, thrust mode, packs and anti ice option, and with an L, C or R runway. The codes must mean what the README says.
3. Add the aircraft to the table in the README.
4. In the aircraft's app, read the variables and fill the plan as [CrewMate A350](https://github.com/CrewMate-Flight-Sim/CrewMateA350) does.

If a code means something else on that aircraft, don't change its meaning for the others.

## Releasing (repo owners)

1. Raise `version` in `package.json` and name the section in `CHANGELOG.md`. If a variable or code was added, raise `CONTRACT_VERSION` in `src/relay.js` too.
2. Build, and test the zip in the sim.
3. Create the release `vX.Y.Z` and attach the zip. The apps link to the latest release, so they need no change.

The package folder is always called `crewmate-fms-relay`, so that a new version replaces the old one.

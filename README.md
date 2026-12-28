# CrewMate INI Relay

An optional MSFS 2024 add-on that shares the FMS takeoff data of iniBuilds aircraft with the CrewMate apps, which use it to fill the Takeoff Plan. One add-on serves every CrewMate app: install it once. CrewMate works without it.

It only reads. Nothing in the FMS is changed.

## Install

1. Download `crewmate-fms-relay` (.zip) from the [latest release](https://github.com/CrewMate-Flight-Sim/CrewMate-INI-Relay/releases/latest).
2. Extract it and copy the `crewmate-fms-relay` folder into your MSFS 2024 Community folder, replacing any older one.
3. Restart MSFS.

To check it, load the aircraft and open **CrewMate Relay** on the MSFS tablet. It shows **Receiving FMS data** and the values it reads.

## Aircraft

| Aircraft       | Status                                              |
| -------------- | --------------------------------------------------- |
| iniBuilds A350 | Checked against the FMS                             |
| iniBuilds A380 | Same relay code in the A380 app, live check pending |

Other iniBuilds aircraft may answer the same requests, but each one must be checked first (see [CONTRIBUTING](CONTRIBUTING.md#adding-an-aircraft)).

## How it works

- It is an app on the MSFS tablet that starts with the tablet, whether or not the user opens it.
- Every 5 seconds it asks the aircraft for its takeoff data over the sim's communication bus (`XCheckAvionicsRequest`). On the ground it also asks for the runway every 15 seconds (`ReqFmsProcedures`).
- It writes the answers to `L:CREWMATE_FMS_*` variables, which the apps read through SimConnect.

## The contract with the apps

Every app depends on these names and codes. **After the first release they are only added to, never renamed, removed or given another meaning.**

| Variable                | Value                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| `CREWMATE_FMS_VERSION`  | Contract version, now 1. Raised when a variable or code is added. 0 = nothing received     |
| `CREWMATE_FMS_REPLIES`  | Counts up with every takeoff data answer, written after the other values                   |
| `CREWMATE_FMS_V1`       | V1 in knots                                                                                |
| `CREWMATE_FMS_VR`       | VR in knots                                                                                |
| `CREWMATE_FMS_V2`       | V2 in knots                                                                                |
| `CREWMATE_FMS_FLAPS`    | Takeoff flaps, as the aircraft sends them                                                  |
| `CREWMATE_FMS_THR`      | 0 = TOGA, 1 = FLEX                                                                         |
| `CREWMATE_FMS_PACKS`    | 0 = OFF/APU (one FMS option), 1 = ON                                                       |
| `CREWMATE_FMS_ANTI_ICE` | 0 = OFF, 1 = ENG, 2 = ENG + WING                                                           |
| `CREWMATE_FMS_RUNWAY`   | Runway number x 10, plus 0 = none, 1 = L, 2 = C, 3 = R: 27 = 270, 27L = 271. 0 = no runway |

What an app must allow for:

- The variables keep their last values when the relay stops. Trust them only while `REPLIES` changes, and ignore the first count seen.
- An FMS that is not filled in sends 0, which also means TOGA, packs off and anti ice off. Wait for the V-speeds before using the rest.
- The relay passes on what the aircraft sends. What the values mean for the Takeoff Plan is decided in each app.

## License

GPL-3.0, like the aircraft apps. See [LICENSE](LICENSE).

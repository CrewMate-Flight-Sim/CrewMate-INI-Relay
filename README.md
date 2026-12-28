# CrewMate INI Relay

If you fly an iniBuilds aircraft with CrewMate, this MSFS 2024 add-on fills the Takeoff Plan from the FMS so you don't have to type it. It only reads the FMS and never changes anything in it.

The add-on is optional, and you only install it once, even if you use CrewMate with more than one iniBuilds aircraft.

## Install

1. Download `crewmate-fms-relay` (.zip) from the [latest release](https://github.com/CrewMate-Flight-Sim/CrewMate-INI-Relay/releases/latest).
2. Extract it and copy the `crewmate-fms-relay` folder into your MSFS 2024 Community folder, replacing any older one.
3. Restart MSFS.

To check that it works, load the aircraft and open **CrewMate Relay** on the MSFS tablet. You should see **Receiving FMS data** and the values from the FMS.

## Aircraft

| Aircraft       | Status                                  |
| -------------- | --------------------------------------- |
| iniBuilds A350 | Checked against the FMS                 |
| iniBuilds A380 | Uses the same relay, live check pending |

Other iniBuilds aircraft may work too, but each one has to be checked first. [CONTRIBUTING](CONTRIBUTING.md#adding-an-aircraft) explains how.

## How it works

The relay is an app on the MSFS tablet. It starts with the tablet, so you don't need to open it.

Every 5 seconds it asks the aircraft for its takeoff data over the sim's communication bus (`XCheckAvionicsRequest`). On the ground it also asks for the runway every 15 seconds (`ReqFmsProcedures`). It writes the answers to `L:CREWMATE_FMS_*` variables, and the CrewMate apps read those through SimConnect.

## Variables

The apps depend on these names and codes. **Once the first release is out, you can add new ones, but never rename or remove one or change what it means.**

| Variable                | Value                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------- |
| `CREWMATE_FMS_VERSION`  | Version of this list, now 1. Goes up when a variable or code is added. 0 = nothing received |
| `CREWMATE_FMS_REPLIES`  | Goes up by one with every takeoff data answer, after the other values are written           |
| `CREWMATE_FMS_V1`       | V1 in knots                                                                                 |
| `CREWMATE_FMS_VR`       | VR in knots                                                                                 |
| `CREWMATE_FMS_V2`       | V2 in knots                                                                                 |
| `CREWMATE_FMS_FLAPS`    | Takeoff flaps, as the aircraft sends them                                                   |
| `CREWMATE_FMS_THR`      | 0 = TOGA, 1 = FLEX                                                                          |
| `CREWMATE_FMS_PACKS`    | 0 = OFF/APU (one FMS option), 1 = ON                                                        |
| `CREWMATE_FMS_ANTI_ICE` | 0 = OFF, 1 = ENG, 2 = ENG + WING                                                            |
| `CREWMATE_FMS_RUNWAY`   | Runway number x 10, plus 0 = none, 1 = L, 2 = C, 3 = R: 27 = 270, 27L = 271. 0 = no runway  |

If you're reading them in an app:

- The variables keep their last values when the relay stops. Only trust them while `REPLIES` is changing, and ignore the first count you see, because it may be an old one.
- Before the FMS is filled in, it sends 0, which also means TOGA, packs off and anti ice off. Wait for the V-speeds before you use the rest.
- The relay passes on whatever the aircraft sends. Each app decides what to do with it in the Takeoff Plan.

## License

GPL-3.0, like the aircraft apps. See [LICENSE](LICENSE).

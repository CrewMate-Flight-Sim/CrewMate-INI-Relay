/* global console, process */
// Builds the MSFS add-on and its zip: npm run build (needs the MSFS 2024 SDK samples)
import { execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import fs from "node:fs"
import path from "node:path"

import { rolldown } from "rolldown"

const ROOT = import.meta.dirname
const { name: NAME, version: VERSION } = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"))
const DIST = path.join(ROOT, "dist")
const PACKAGE = path.join(DIST, NAME)
const APP = path.join(PACKAGE, "html_ui/efb_ui/efb_apps/CrewMateRelay")
const SDK = process.env.MSFS_SDK ?? "C:/MSFS 2024 SDK"
const EFB_API = path.join(SDK, "Samples/DevmodeProjects/EFB/PackageSources/efb_api/dist/index.js")

if (!fs.existsSync(EFB_API)) throw new Error(`[FmsRelay] MSFS 2024 SDK samples not found, check MSFS_SDK: ${EFB_API}`)

fs.rmSync(DIST, { recursive: true, force: true })

const bundle = await rolldown({
  input: path.join(ROOT, "src/CrewMateRelay.js"),
  external: ["@microsoft/msfs-sdk"],
  resolve: { alias: { "@efb/efb-api": EFB_API } },
  // The sim's browser is too old for newer syntax
  transform: { target: "es2017" }
})
await bundle.write({
  file: path.join(APP, "CrewMateRelay.js"),
  format: "iife",
  keepNames: true,
  globals: { "@microsoft/msfs-sdk": "msfssdk" }
})

fs.mkdirSync(path.join(APP, "Assets"))
fs.copyFileSync(path.join(ROOT, "src/app-icon.png"), path.join(APP, "Assets/app-icon.png"))
// The tablet loads a stylesheet with the same name as the script
fs.writeFileSync(path.join(APP, "CrewMateRelay.css"), "/* No styles needed */\n")

const content = fs
  .readdirSync(PACKAGE, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => {
    const file = path.join(entry.parentPath, entry.name)
    const { size, mtimeMs } = fs.statSync(file)
    // The sim expects Windows file times: 100 ns steps since 1601
    const date = Number((BigInt(Math.trunc(mtimeMs)) + 11644473600000n) * 10000n)
    return { path: path.relative(PACKAGE, file).replaceAll("\\", "/"), size, date }
  })
const manifest = {
  dependencies: [],
  content_type: "MISC",
  title: "CrewMate FMS Relay",
  manufacturer: "",
  creator: "CrewMate",
  package_version: VERSION,
  minimum_game_version: "1.0.0",
  release_notes: { neutral: { LastUpdate: "", OlderHistory: "" } },
  total_package_size: String(content.reduce((sum, file) => sum + file.size, 0)).padStart(20, "0")
}
fs.writeFileSync(path.join(PACKAGE, "layout.json"), JSON.stringify({ content }, null, 2))
fs.writeFileSync(path.join(PACKAGE, "manifest.json"), JSON.stringify(manifest, null, 2))

// Windows' own tar, because Git's has no zip support
const zip = `${NAME}-${VERSION}.zip`
execFileSync("C:/Windows/System32/tar.exe", ["-a", "-c", "-f", zip, NAME], { cwd: DIST })
// The apps check their download against it
const sha256 = createHash("sha256")
  .update(fs.readFileSync(path.join(DIST, zip)))
  .digest("hex")
fs.writeFileSync(path.join(DIST, "SHA256SUMS"), `${sha256}  ${zip}\n`)
console.log(`[FmsRelay] Built dist/${zip}`)

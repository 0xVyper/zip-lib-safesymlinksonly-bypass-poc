# zip-lib: `safeSymlinksOnly` bypass by entry order

| | |
|---|---|
| Advisory | [GHSA-j64q-vqjm-vm28](https://github.com/fpsqdb/zip-lib/security/advisories/GHSA-j64q-vqjm-vm28) |
| CVE | requested, not assigned yet |
| Affected | `zip-lib` <= 1.5.2 |
| Fixed | 1.5.3 |
| Class | CWE-59, CVSS 3.1 6.5 (`AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:N/A:N`) |

With `safeSymlinksOnly: true`, an archive with two symlinks in the right order leaves a link that points outside the target folder. Anything that later reads the extracted tree can be made to read another file.

## Run

```sh
docker build -t ziplib-poc . && docker run --rm --network none ziplib-poc
docker build -t ziplib-fixed --build-arg VERSION=1.5.3 . && docker run --rm --network none ziplib-fixed
```

Without Docker: `npm i --ignore-scripts zip-lib@1.5.2 yazl && node poc.js`. It only touches a temporary folder and reads a canary it created.

## Fix

`npm i zip-lib@latest`. For research and testing on systems you own.

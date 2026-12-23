# zip-lib 1.5.2: `safeSymlinksOnly` bypass by entry order

**Private: under coordinated disclosure (GHSA-j64q-vqjm-vm28). Do not share.**

The link target is checked when the link is created. For `b -> a/..` before `a` exists, `a/..` is resolved textually and accepted; the later `a -> .` makes `b` point outside the target folder. The other order is refused. Writes through `b` are still refused (`AFWRITE`), so the impact is on whatever reads the extracted tree.

CWE-59. Suggested CVSS 3.1: `AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:N/A:N`.

```sh
docker build -t ziplib-poc . && docker run --rm --network none ziplib-poc
```

Fix: after processing all entries, resolve every created link again and reject those outside the root.

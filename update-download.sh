#!/bin/sh
# Pull the Swift notebauer release into download/, check its checksums,
# and update the version shown in the footer. Run from anywhere.
set -e
cd "$(dirname "$0")"
# The Swift app's release (the universal app is now "Latest" and has other file names). Pass a tag to override.
TAG=${1:-v1.14.2}
gh release download "$TAG" -R wilbursalazar/Notebauer \
  -p 'Notebauer-Mac.zip' -p 'Notebauer-Clipper-LibreWolf.xpi' -p 'SHA256SUMS.txt' \
  -D download --clobber
(cd download && grep -E 'Notebauer-Mac.zip|Notebauer-Clipper-LibreWolf.xpi' SHA256SUMS.txt | shasum -a 256 -c -)
VER=${TAG#v}
sed -i '' -E "s/Version [0-9][0-9.]* · checksums/Version $VER · checksums/" index.html docs.html
echo "download/ now holds $TAG. Upload the site to publish it."

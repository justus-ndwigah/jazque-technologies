#!/usr/bin/env bash
# Downloads the stock photos used by the site into assets/images/.
# A photo that cannot be downloaded is skipped; this script never fails the deployment.
cd "$(dirname "$0")/.." || exit 0
mkdir -p assets/images
for id in photo-1788517640554-2250cd7f4744 photo-1611348524140-53c9a25263d6 photo-1683435299487-12296f884718 photo-1776781205743-33b4c1106adc photo-1713746834234-d2af42bb1b42 photo-1794390884071-a228d24889ca; do
  if [ -f "assets/images/$id.jpg" ]; then echo "Skipping $id (already exists)"; continue; fi
  echo "Downloading $id"
  if ! curl -fsSL --max-time 30 -o "assets/images/$id.jpg" "https://images.unsplash.com/$id?auto=format&fit=crop&w=1200&q=85"; then
    echo "Could not download $id - skipping"; rm -f "assets/images/$id.jpg"
  fi
done
echo "Done."
exit 0

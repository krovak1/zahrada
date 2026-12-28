#!/usr/bin/env bash
set -euo pipefail
# dabing je velký, na Play jde jako samostatný díl, který se nainstaluje spolu s hrou
python3 - <<'P'
f='android/app/build.gradle';s=open(f).read()
n=s.replace("    into web\n","    exclude 'assets/dabing/**'\n    into web\n",1).replace("android {\n","android {\n    assetPacks = [':dabing']\n",1);assert len(n)-len(s)>50;open(f,'w').write(n)
P
echo "include ':dabing'" >> android/settings.gradle
mkdir -p android/dabing/src/main/assets/assets; mv assets/dabing android/dabing/src/main/assets/assets/dabing
cat > android/dabing/build.gradle <<'X'
plugins { id 'com.android.asset-pack' }
assetPack { packName = 'dabing'; dynamicDelivery { deliveryType = 'install-time' } }
X
sed -i 's/plugins {/plugins { id "com.android.asset-pack" version "8.9.3" apply false;/' android/build.gradle
gradle --no-daemon -p android bundleRelease
cp android/app/build/outputs/bundle/release/app-release.aab vystup-play/app.aab

"""Changes what the app knows about AndroidWifi, so the same router looks new or fake. Usage: known-as.py same|other"""
import json, sqlite3, subprocess, sys
APP = 'com.atik806.eviltwindetector'
DB = f'/data/data/{APP}/files/SQLite/evil-twin.db'
def adb(*a): return subprocess.run(['adb', *a], check=True, capture_output=True, text=True).stdout.strip()
adb('shell', 'am', 'force-stop', APP)
for end in ('', '-wal', '-shm'):
    subprocess.run(['adb', 'pull', DB + end, 'known.db' + end], capture_output=True)
db = sqlite3.connect('known.db')
bssids, vendors = db.execute("SELECT bssids, vendors FROM trusted_networks WHERE ssid = 'AndroidWifi'").fetchone()
real = json.loads(bssids)[0]
if sys.argv[1] == 'same':
    new = ([real[:8] + ':aa:bb:cc'], json.loads(vendors))
else:
    new = (['00:00:0c:11:22:33'], ['Cisco Systems, Inc'])
print('real', bssids, vendors, '-> known as', new)
db.execute("UPDATE trusted_networks SET bssids = ?, vendors = ? WHERE ssid = 'AndroidWifi'", [json.dumps(x) for x in new])
db.commit(); db.execute('PRAGMA wal_checkpoint(TRUNCATE)'); db.close()
owner = adb('shell', 'stat', '-c', '%u:%g', DB)
adb('shell', 'rm', '-f', DB + '-wal', DB + '-shm')
adb('push', 'known.db', DB)
adb('shell', 'chown', owner, DB); adb('shell', 'restorecon', DB)
for end in ('', '-wal', '-shm'): subprocess.run(['rm', '-f', 'known.db' + end])

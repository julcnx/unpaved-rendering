import zipfile, pathlib
name = 'org/openmaptiles/layers/Transportation.class'
data = zipfile.ZipFile('planetiler.jar').read(name)
# v0.11.2 javap: surface() #756, bipush 12, setAttrWithMinzoom #685
pattern = bytes.fromhex('b8 02f4 10 0c b6 02ad')
assert data.count(pattern) == 1
dest = pathlib.Path('z7', name)
dest.parent.mkdir(parents=True, exist_ok=True)
dest.write_bytes(data.replace(pattern, pattern.replace(b'\x0c', b'\x07')))

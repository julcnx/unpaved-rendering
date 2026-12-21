import gzip
import sqlite3
import sys
from mapbox_vector_tile.Mapbox.vector_tile_pb2 import tile


def measure(path, zoom):
    size = features = tagged = 0
    with sqlite3.connect(f'file:{path}?mode=ro', uri=True) as db:
        for data, in db.execute('SELECT tile_data FROM tiles WHERE zoom_level=?', (zoom,)):
            size += len(data)
            for layer in tile.FromString(gzip.decompress(data)).layers:
                assert layer.name == 'transportation'
                features += len(layer.features)
                if 'surface' in layer.keys:
                    key = list(layer.keys).index('surface')
                    tagged += sum(key in f.tags[::2] for f in layer.features)
    return size, features, tagged


print('area,zoom,base_bytes,z7_bytes,base_features,z7_features,base_surface,z7_surface')
for area in sys.argv[1:]:
    for zoom in range(7, 13):
        base, changed = [measure(f'{area}-{v}.mbtiles', zoom) for v in ('base', 'z7')]
        print(area, zoom, base[0], changed[0], base[1], changed[1], base[2], changed[2], sep=',')

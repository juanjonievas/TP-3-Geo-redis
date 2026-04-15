from connectiondb import r

lugares_cdelu = {
    "cervecerias": [
        (-58.2335, -32.4815, "Cervecería 7 Colinas"),
        (-58.2350, -32.4830, "Lagash Cervecería"),
        (-58.2300, -32.4780, "Drakkar Brewpub")
    ],
    "universidades": [
        (-58.2340, -32.4795, "UADER FCYT"),
        (-58.2250, -32.4800, "UTN"),
        (-58.2500, -32.4820, "UNER")
    ],
    "farmacias": [
        (-58.2320, -32.4810, "Farmacia Centro"),
        (-58.2360, -32.4825, "Farmacia Círculo Médico"),
        (-58.2410, -32.4750, "Farmacia del Pueblo")
    ],
    "emergencias": [
        (-58.2550, -32.4750, "Hospital Urquiza"),
        (-58.2310, -32.4840, "Bomberos")
    ],
    "supermercados": [
        (-58.2380, -32.4810, "Gran Rex"),
        (-58.2340, -32.4860, "Super Día")
    ]
}

print("Cargando datos en Redis...")

pipeline = r.pipeline()

for grupo, puntos in lugares_cdelu.items():
    for lng, lat, nombre in puntos:
        pipeline.geoadd(grupo, (lng, lat, nombre))

pipeline.execute()

print("Datos cargados correctamente")

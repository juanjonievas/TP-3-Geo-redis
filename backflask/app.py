from flask import Flask, request, jsonify
from flask_cors import CORS
from connectiondb import r

app = Flask(__name__)
CORS(app)

#Agregar lugar
@app.route('/lugar', methods=['POST'])
def agregar_lugar():
    data = request.json

    if not data:
        return jsonify({"error": "No se enviaron datos"}), 400

    try:
        grupo = data['grupo']
        nombre = data['nombre']
        lat = float(data['lat'])
        lng = float(data['lng'])
    except:
        return jsonify({"error": "Datos inválidos"}), 400

    r.geoadd(grupo, (lng, lat, nombre))

    return jsonify({"mensaje": "Lugar agregado correctamente"})


# Buscar cercanos
@app.route('/cercanos', methods=['GET'])
def cercanos():
    grupo = request.args.get('grupo')
    lat = request.args.get('lat')
    lng = request.args.get('lng')

    if not grupo or not lat or not lng:
        return jsonify({"error": "Faltan parámetros"}), 400

    lugares = r.georadius(grupo, float(lng), float(lat), 5, unit='km', withdist=True)

    resultado = []
    for lugar in lugares:
        resultado.append({
            "nombre": lugar[0],
            "distancia_km": lugar[1]
        })

    return jsonify(resultado)

@app.route('/lugares')
def obtener_lugares():
    grupo = request.args.get('grupo')

    lugares = r.georadius(grupo, 0, 0, 100, unit="km", withcoord=True)

    resultado = []

    for lugar in lugares:
        nombre = lugar[0].decode("utf-8")
        lng = lugar[1][0]
        lat = lugar[1][1]

        resultado.append({
            "nombre": nombre,
            "lat": lat,
            "lng": lng
        })

    return jsonify(resultado)



# Distancia
@app.route('/distancia', methods=['GET'])
def distancia():
    grupo = request.args.get('grupo')
    lugar1 = request.args.get('lugar1')
    lugar2 = request.args.get('lugar2')

    if not grupo or not lugar1 or not lugar2:
        return jsonify({"error": "Faltan parámetros"}), 400

    dist = r.geodist(grupo, lugar1, lugar2, unit='km')

    if dist is None:
        return jsonify({"error": "Lugar no encontrado"}), 404

    return jsonify({"distancia_km": dist})


# Grupos
@app.route('/grupos', methods=['GET'])
def grupos():
    return jsonify([
        "cervecerias",
        "universidades",
        "farmacias",
        "emergencias",
        "supermercados"
    ])


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)

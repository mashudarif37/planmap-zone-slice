module.exports = function transform(layer, field, value) {
  if (layer?.type !== 'FeatureCollection' || !Array.isArray(layer.features)) {
    throw new Error('Expected a GeoJSON FeatureCollection')
  }
  const { bbox, ...collection } = layer
  return { ...collection, features: layer.features.filter(feature => {
    const code = feature.properties?.[field]
    return (typeof code === 'string' || typeof code === 'number') && String(code) === value
  }) }
}

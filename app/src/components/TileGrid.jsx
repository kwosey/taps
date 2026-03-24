import Tile from './Tile'

export default function TileGrid({ categories, dayData, onTap, onLongPress }) {
  return (
    <div className="tile-grid">
      {categories.map(cat => (
        <Tile
          key={cat.id}
          category={cat}
          value={dayData[cat.id] || 0}
          onTap={onTap}
          onLongPress={onLongPress}
        />
      ))}
    </div>
  )
}

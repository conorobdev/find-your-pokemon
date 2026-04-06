import { useState, useRef } from 'react'
import './App.css'

const TOTAL_POKEMON = 1025

const TYPE_COLORS: Record<string, string> = {
  fire: '#F08030', water: '#6890F0', grass: '#78C850', electric: '#F8D030',
  psychic: '#F85888', ice: '#98D8D8', dragon: '#6db8e8', dark: '#705848',
  fairy: '#EE99AC', normal: '#A8A878', fighting: '#C03028', flying: '#A890F0',
  poison: '#A040A0', ground: '#E0C068', rock: '#B8A038', bug: '#A8B820',
  ghost: '#8a7faa', steel: '#B8B8D0',
}

const STAT_LABELS: Record<string, string> = {
  hp: 'HP', attack: 'ATK', defense: 'DEF',
  'special-attack': 'SpATK', 'special-defense': 'SpDEF', speed: 'SPD',
}

interface PokemonStat {
  base_stat: number
  stat: { name: string }
}

interface PokemonType {
  type: { name: string }
}

interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  base_experience: number | null
  types: PokemonType[]
  stats: PokemonStat[]
  sprites: {
    front_default: string | null
    other?: {
      'official-artwork'?: {
        front_default: string | null
      }
    }
  }
}

function randomSpriteUrl(): string {
  const id = Math.floor(Math.random() * TOTAL_POKEMON) + 1
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}

export default function App() {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null)
  const [spinning, setSpinning] = useState(false)
  const [slotSprite, setSlotSprite] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const spinTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  function runSlot(step: number, maxSteps: number, finalSprite: string, onDone: () => void) {
    const isLast = step >= maxSteps
    setSlotSprite(isLast ? finalSprite : randomSpriteUrl())
    if (!isLast) {
      const delay = 60 + Math.pow(step / maxSteps, 2) * 460
      spinTimeout.current = setTimeout(() => runSlot(step + 1, maxSteps, finalSprite, onDone), delay)
    } else {
      onDone()
    }
  }

  async function fetchRandom() {
    if (spinTimeout.current) clearTimeout(spinTimeout.current)
    setSpinning(true)
    setPokemon(null)
    setSlotSprite(randomSpriteUrl())
    setError(null)

    try {
      const id = Math.floor(Math.random() * TOTAL_POKEMON) + 1
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      if (!res.ok) throw new Error('Failed to fetch Pokémon')
      const data: Pokemon = await res.json()

      const finalSprite =
        data.sprites?.other?.['official-artwork']?.front_default ||
        data.sprites?.front_default ||
        randomSpriteUrl()

      runSlot(0, 18, finalSprite, () => {
        setSpinning(false)
        setPokemon(data)
      })
    } catch (e) {
      setSpinning(false)
      setSlotSprite(null)
      setError(e instanceof Error ? e.message : 'Something went wrong')
    }
  }

  const sprite =
    pokemon?.sprites?.other?.['official-artwork']?.front_default ||
    pokemon?.sprites?.front_default

  const primaryType = pokemon?.types?.[0]?.type?.name
  const bgColor = primaryType ? (TYPE_COLORS[primaryType] ?? '#6890F0') : '#6890F0'

  return (
    <div className="app">
      <div className="header">
        <h1>Find Your Poki</h1>
        <p>Discover a random Pokémon from the Pokédex</p>
      </div>

      <button className="roll-btn" onClick={fetchRandom} disabled={spinning}>
        {spinning ? 'Rolling...' : '✦ Find a Pokémon'}
      </button>

      {error && <p className="error">{error}</p>}

      {spinning && slotSprite && (
        <div className="slot-machine">
          <div className="slot-window">
            <img
              key={slotSprite}
              src={slotSprite}
              alt=""
              className="slot-sprite"
            />
          </div>
          <p className="slot-label">???</p>
        </div>
      )}

      {pokemon && (
        <div className="card" style={{ '--type-color': bgColor } as React.CSSProperties}>
          <div className="card-header">
            <span className="poke-id">#{String(pokemon.id).padStart(3, '0')}</span>
            <div className="types">
              {pokemon.types.map(({ type }) => (
                <span
                  key={type.name}
                  className="type-badge"
                  style={{ backgroundColor: TYPE_COLORS[type.name] ?? '#888' }}
                >
                  {type.name}
                </span>
              ))}
            </div>
          </div>

          {sprite && (
            <div className="sprite-wrap">
              <img src={sprite} alt={pokemon.name} className="sprite" />
            </div>
          )}

          <h2 className="poke-name">{pokemon.name}</h2>

          <div className="info-row">
            <div className="info-item">
              <span className="info-label">Height</span>
              <span className="info-value">{(pokemon.height / 10).toFixed(1)} m</span>
            </div>
            <div className="info-item">
              <span className="info-label">Weight</span>
              <span className="info-value">{(pokemon.weight / 10).toFixed(1)} kg</span>
            </div>
            <div className="info-item">
              <span className="info-label">Base XP</span>
              <span className="info-value">{pokemon.base_experience ?? '—'}</span>
            </div>
          </div>

          <div className="stats">
            {pokemon.stats.map(({ stat, base_stat }) => (
              <div key={stat.name} className="stat-row">
                <span className="stat-name">{STAT_LABELS[stat.name] ?? stat.name}</span>
                <div className="stat-bar-bg">
                  <div
                    className="stat-bar"
                    style={{ width: `${Math.min((base_stat / 255) * 100, 100)}%` }}
                  />
                </div>
                <span className="stat-val">{base_stat}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

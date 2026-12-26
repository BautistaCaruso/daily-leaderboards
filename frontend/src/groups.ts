import { games } from './games'

export type Player = {
  name: string
  grades: number[] // today's grades, in the same order as the games; 0 means not played
}

export type Group = {
  id: string
  name: string
  players: Player[]
}

// The sum of the player's grades, rounded to one decimal.
export function total(player: Player) {
  const sum = player.grades.reduce((a, b) => a + b, 0)
  return Math.round(sum * 10) / 10
}

// Divides by every game, so a game that was not played counts as 0.
export function average(player: Player) {
  return total(player) / games.length
}

// 1 for the best total. Players with the same total share a position.
export function position(group: Group, player: Player) {
  const better = group.players.filter((other) => total(other) > total(player))
  return better.length + 1
}

export function ranking(group: Group) {
  return [...group.players].sort((a, b) => total(b) - total(a))
}

// Made-up players until the backend sends real groups.
export const you: Player = { name: 'You', grades: [0, 7.9, 6.5, 8.2, 7.1, 8.8, 0, 6.7, 2.8] }
const mora: Player = { name: 'Mora', grades: [9.1, 8.3, 7.5, 6, 8.4, 7.2, 8, 0, 7.5] }
const ana: Player = { name: 'Ana', grades: [7.7, 9.2, 8, 0, 6.9, 8.1, 0, 7, 6.2] }
const leo: Player = { name: 'Leo', grades: [8.8, 6.1, 0, 7.4, 0, 9.3, 7.7, 8.1, 0] }
const teo: Player = { name: 'Teo', grades: [5.2, 0, 7, 0, 6.3, 0, 0, 0, 9.5] }
const sol: Player = { name: 'Sol', grades: [6.1, 5.4, 7.7, 6.8, 0, 7, 5.9, 7.2, 4.1] }
const nico: Player = { name: 'Nico', grades: [0, 8.6, 0, 7.9, 8.8, 0, 0, 6.6, 0] }

export const sampleGroups: Group[] = [
  { id: 'sunday', name: 'Sunday crew', players: [you, mora, ana, leo, teo] },
  { id: 'office', name: 'Office', players: [you, sol, nico] },
]
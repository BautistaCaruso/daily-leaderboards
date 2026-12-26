import { sampleDays, toDays, type Day } from './days'
import { games } from './games'

export type Player = {
  name: string
  grades: number[] // today's grades, in the same order as the games; 0 means not played
  days: Day[] // the last 30 days, oldest first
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

export function inviteLink(group: Group) {
  return `${location.origin}/join/${group.id}`
}

export function findByLink(groups: Group[], link: string) {
  return groups.find((group) => link.trim() === inviteLink(group))
}

export function isMember(group: Group) {
  return group.players.includes(you)
}

// Whoever creates a group is its first member. The backend will choose the id.
export function newGroup(name: string): Group {
  return { id: Math.random().toString(36).slice(2, 10), name, players: [you] }
}

// Made-up players until the backend sends real groups. "past" has one digit per
// day before today: how many games were played, at about 8 points each.
function samplePlayer(name: string, grades: number[], past: string): Player {
  const player: Player = { name, grades, days: [] }
  const pastDays = [...past].map((digit) => [Number(digit) * 8, Number(digit)])
  const playedToday = grades.filter((grade) => grade > 0).length
  player.days = toDays([...pastDays, [total(player), playedToday]])
  return player
}

export const you: Player = {
  name: 'You',
  grades: [0, 7.9, 6.5, 8.2, 7.1, 8.8, 0, 6.7, 2.8],
  days: sampleDays,
}
const mora = samplePlayer('Mora', [9.1, 8.3, 7.5, 6, 8.4, 7.2, 8, 0, 7.5], '25444364643244332365446643253')
const ana = samplePlayer('Ana', [7.7, 9.2, 8, 0, 6.9, 8.1, 0, 7, 6.2], '06644634264446464463429664430')
const leo = samplePlayer('Leo', [8.8, 6.1, 0, 7.4, 0, 9.3, 7.7, 8.1, 0], '43942063642463646043236460036')
const teo = samplePlayer('Teo', [5.2, 0, 7, 0, 6.3, 0, 0, 0, 9.5], '40200032230224224200042004020')
const sol = samplePlayer('Sol', [6.1, 5.4, 7.7, 6.8, 0, 7, 5.9, 7.2, 4.1], '56475064755846570654756485675')
const nico = samplePlayer('Nico', [0, 8.6, 0, 7.9, 8.8, 0, 0, 6.6, 0], '30420350024300420530240033254')

export const sampleGroups: Group[] = [
  { id: 'sunday', name: 'Sunday crew', players: [you, mora, ana, leo, teo] },
  { id: 'office', name: 'Office', players: [you, sol, nico] },
  { id: 'trivia', name: 'Trivia night', players: [mora, sol, nico] }, // not joined yet
]
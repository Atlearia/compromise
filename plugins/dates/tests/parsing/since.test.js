import test from 'tape'
import nlp from '../_lib.js'
import checkDate from '../_date-fixture.js'
const here = '[dates/parsing/since] '

test(here + 'most recent occurrence', t => {
  const today = '2026-03-18' // Wednesday
  const context = { today, timezone: 'Etc/UTC' }
  const arr = [
    ['sales are up since june', '2025-06-01', today],
    ['since january', '2026-01-01', today],
    ['since march 25', '2025-03-25', today],
    ['since march 1', '2026-03-01', today],
    ['since feb 29', '2024-02-29', today],
    ['since friday', '2026-03-13', today],
    ['since monday', '2026-03-16', today],
    ['since q4', '2025-10-01', today],
    ['since summer', '2025-06-01', today],
    ['since easter', '2025-04-20', today],
    ['since last june', '2025-06-01', today],
    ['since june 2024', '2024-06-01', today],
    ['since june 2028', today, '2028-06-01'],
    ['since next friday', today, '2026-03-27'],
    ['until june', today, '2026-06-01'],
  ]
  arr.forEach(row => checkDate(t, nlp, context, row))
  t.end()
})

test(here + 'a holiday that has already passed this year', t => {
  const context = { today: '2024-04-08', timezone: 'Etc/UTC' }
  checkDate(t, nlp, context, ['since easter', '2024-03-31', '2024-04-08'])
  t.end()
})

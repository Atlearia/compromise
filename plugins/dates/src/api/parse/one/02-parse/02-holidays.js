import { Holiday } from '../units/index.js'
import spacetimeHoliday from 'spacetime-holiday'
import { relativeYear } from '../_lib.js'

const parseHoliday = function (doc, context) {
  let unit = null
  const m = doc.match('[<holiday>#Holiday+] [<year>#Year?]')
  if (!m.found) {
    return null
  }
  let year = context.today.year()
  let hasYear = m.groups('year').found
  if (hasYear) {
    year = Number(m.groups('year').text('reduced')) || year
  } else if (relativeYear(doc, context)) {
    year = relativeYear(doc, context)
    hasYear = true
  }
  // "new year's eve" is listed as 'new years eve'
  const str = m.groups('holiday').text('reduced').replace(/'s\b/g, 's')
  let s = spacetimeHoliday(str, year, context.timezone)
  if (s !== null) {
    // Recalculate moving holidays in the right year for 'since easter'.
    if (!hasYear && context.preferPast && s.isAfter(context.today)) {
      s = spacetimeHoliday(str, year - 1, context.timezone)
    } else if (!hasYear && !context.preferPast && s.isBefore(context.today.startOf('day'))) {
      s = spacetimeHoliday(str, year + 1, context.timezone)
    }
    unit = new Holiday(s, null, context)
  }
  return unit
}
export default parseHoliday

// democal: write the demo calendars, events and reminders for WallCal's Debug-only `-demoData`.
// usage: democal <out.json>
// WallCal holds them in memory (format in the WallCal repo's WallCal/Models/DemoData.swift): no calendar or list is
// read or written, so captures need no Calendar access and can't touch the user's data. launch.sh passes the file.
import Foundation

let out = URL(fileURLWithPath: CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : "demo.json")
let calendar = Calendar.current
let now = Date()
let timed = DateFormatter(), dated = DateFormatter()
timed.locale = Locale(identifier: "en_US_POSIX"); timed.dateFormat = "yyyy-MM-dd'T'HH:mm"
dated.locale = Locale(identifier: "en_US_POSIX"); dated.dateFormat = "yyyy-MM-dd"

func day(_ d: Int, _ h: Int = 0, _ m: Int = 0) -> Date {
    // Days in the current month.
    var comps = calendar.dateComponents([.year, .month], from: now)
    comps.day = d; comps.hour = h; comps.minute = m
    return calendar.date(from: comps)!
}

// Work first: launch.sh's ONLY_FIRST keeps just this one
let calendars = [["title": "Work", "color": "#3B82F6"], ["title": "Personal", "color": "#F2683F"], ["title": "Fitness", "color": "#22C55E"]]
var events: [[String: Any]] = []
func ev(_ c: String, _ title: String, _ start: Date, mins: Int = 60, allDay: Bool = false, location: String? = nil) {
    var e: [String: Any] = ["title": title, "calendar": c, "allDay": allDay]
    if allDay {
        e["start"] = dated.string(from: start); e["end"] = dated.string(from: start)
    } else {
        e["start"] = timed.string(from: start); e["end"] = timed.string(from: start.addingTimeInterval(TimeInterval(mins * 60)))
    }
    if let location { e["location"] = location }
    events.append(e)
}

let monthRange = calendar.range(of: .day, in: .month, for: now)!
for d in monthRange {
    let wd = calendar.component(.weekday, from: day(d))
    let weekday = wd >= 2 && wd <= 6
    if weekday { ev("Work", "Team standup", day(d, 9, 30), mins: 15) }
    if wd == 2 { ev("Work", "Sprint planning", day(d, 11), mins: 60) }
    if wd == 3 || wd == 5 { ev("Fitness", "Gym", day(d, 7), mins: 60) }
    if wd == 4 { ev("Work", "Design review", day(d, 14), mins: 60) }
    if wd == 6 { ev("Work", "1:1 with Alex", day(d, 16), mins: 30) }
    if wd == 7 { ev("Fitness", "Morning run", day(d, 8), mins: 45) }
}
ev("Personal", "Lunch with Sam", day(3, 12, 30), mins: 60, location: "Blue Bottle")
ev("Personal", "Dentist", day(6, 10), mins: 45)
ev("Work", "Product launch 🚀", day(10), allDay: true)
ev("Work", "Launch retro", day(12, 15), mins: 60)
ev("Personal", "Mom’s birthday 🎂", day(14), allDay: true)
ev("Personal", "Dinner with Jamie", day(14, 19), mins: 120)
ev("Fitness", "Yoga class", day(16, 18, 30), mins: 60)
ev("Work", "Quarterly review", day(18, 13), mins: 90)
ev("Personal", "Book club", day(19, 19), mins: 90)
ev("Personal", "Flight to Tokyo ✈️", day(21, 10, 40), mins: 180)
ev("Personal", "Tokyo trip", day(22), allDay: true)
ev("Personal", "Tokyo trip", day(23), allDay: true)
ev("Work", "Client workshop", day(25, 10), mins: 120)
ev("Personal", "Haircut", day(27, 17), mins: 45)
ev("Work", "Team dinner 🍜", day(28, 19), mins: 120)

// The Errands list, due later this month (one undated); in memory, so it no longer needs iCloud
let today = calendar.component(.day, from: now)
let reminderSpecs: [(String, Int?)] = [
    ("Pay rent", 1), ("Renew passport", 5), ("Buy Mom’s gift", 12), ("Book Tokyo hotel", 8),
    ("Send invoice to Acme", 3), ("Water the plants", 4), ("Call the bank", nil), ("Pick up dry cleaning", 2),
]
var reminders: [[String: Any]] = []
for (title, offset) in reminderSpecs {
    var r: [String: Any] = ["title": title, "list": "Errands"]
    if let offset { r["due"] = timed.string(from: day(min(today + offset, monthRange.upperBound - 1), 18)) }
    reminders.append(r)
}

let payload: [String: Any] = [
    "calendars": calendars,
    "lists": [["title": "Errands", "color": "#E5452C"]],
    "events": events,
    "reminders": reminders,
]
try! JSONSerialization.data(withJSONObject: payload, options: [.prettyPrinted, .sortedKeys]).write(to: out)
print("demo data: \(events.count) events, \(reminders.count) reminders in \(out.path)")

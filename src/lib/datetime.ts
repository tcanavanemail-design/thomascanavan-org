const TIME_ZONE = "America/New_York";

export function formatEventDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(new Date(iso));
}

export function formatEventTimeRange(startIso: string, endIso: string): string {
  const formatter = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  });
  return `${formatter.format(new Date(startIso))} – ${formatter.format(new Date(endIso))}`;
}

export function formatMonthDay(iso: string): { month: string; day: string } {
  const date = new Date(iso);
  return {
    month: new Intl.DateTimeFormat("en-US", {
      month: "short",
      timeZone: TIME_ZONE,
    }).format(date),
    day: new Intl.DateTimeFormat("en-US", {
      day: "numeric",
      timeZone: TIME_ZONE,
    }).format(date),
  };
}

export function isUpcoming(endIso: string, now = new Date()): boolean {
  return new Date(endIso).getTime() >= now.getTime();
}

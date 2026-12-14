export function isComingSoon(now, start, minutes) {
    const windowMinutes = Number.isInteger(minutes) && minutes >= 0 && minutes <= 1440 ? minutes : 10;
    return now < start && start - now <= windowMinutes * 60_000;
}

import { AvailabilityWindow, LimitedDateRange } from '../../core/content/content.model';

function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export function isWithinDateRange(now: Date, range?: LimitedDateRange): boolean {
  if (!range?.startDate && !range?.endDate) return true;
  const ts = now.getTime();
  const start = range.startDate ? new Date(range.startDate).getTime() : Number.MIN_SAFE_INTEGER;
  const end = range.endDate ? new Date(range.endDate).getTime() : Number.MAX_SAFE_INTEGER;
  return ts >= start && ts <= end;
}

export function isAvailableNow(now: Date, itemWindows?: AvailabilityWindow[], categoryWindows?: AvailabilityWindow[]): boolean {
  const windows = itemWindows?.length ? itemWindows : categoryWindows;
  if (!windows?.length) return true;
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();

  return windows.some((window) => {
    const dayOk = !window.daysOfWeek?.length || window.daysOfWeek.includes(day);
    if (!dayOk) return false;

    if (!window.startTime || !window.endTime) return true;
    const start = toMinutes(window.startTime);
    const end = toMinutes(window.endTime);
    return minutes >= start && minutes <= end;
  });
}

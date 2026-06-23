let activeTimer: number | undefined

function clearReminder(): void {
  if (activeTimer) {
    window.clearTimeout(activeTimer)
    activeTimer = undefined
  }
}

export const notificationService = {
  async requestPermission(): Promise<boolean> {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return false
    }

    const result = await Notification.requestPermission()
    return result === 'granted'
  },
  scheduleDailyReminder(reminderTime: string): void {
    if (typeof window === 'undefined' || !('Notification' in window) || Notification.permission !== 'granted') {
      return
    }

    clearReminder()
    const now = new Date()
    const [hours, minutes] = reminderTime.split(':').map(Number)
    const next = new Date(now)
    next.setHours(hours, minutes, 0, 0)

    if (next <= now) {
      next.setDate(next.getDate() + 1)
    }

    activeTimer = window.setTimeout(() => {
      new Notification('DayEnd Journal', {
        body: 'Time to write today’s reflection.',
      })
      notificationService.scheduleDailyReminder(reminderTime)
    }, next.getTime() - now.getTime())
  },
  cancelReminder(): void {
    clearReminder()
  },
}

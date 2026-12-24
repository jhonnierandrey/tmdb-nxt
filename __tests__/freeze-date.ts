/** Sets the current date. Real timers keep running, so promises still settle. */
export function freezeDate(now: Date) {
  jest.useFakeTimers({
    now,
    doNotFake: [
      "nextTick",
      "queueMicrotask",
      "setImmediate",
      "clearImmediate",
      "setTimeout",
      "clearTimeout",
      "setInterval",
      "clearInterval",
    ],
  });
}

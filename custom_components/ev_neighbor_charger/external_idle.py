"""Watch unowned switch activity without creating accounts or charge sessions."""
import logging

_LOGGER = logging.getLogger(__name__)


class ExternalIdle:
    def __init__(self, idle, later, delay, turn_off):
        self.idle = idle
        self.later = later
        self.delay = delay
        self.turn_off = turn_off
        self.cancel = None
        self.generation = 0
        self.pending = False
        self.closed = False

    def reset(self):
        self.generation += 1
        if self.cancel:
            self.cancel()
            self.cancel = None

    def unload(self):
        self.closed = True
        self.reset()

    def refresh(self):
        if self.closed or not self.idle():
            self.reset()
        elif not self.pending and self.cancel is None:
            token = self.generation

            async def elapsed(_now):
                if token != self.generation or self.closed:
                    return
                self.cancel = None
                self.generation += 1
                if not self.idle():
                    return
                self.pending = True
                try:
                    await self.turn_off()
                except Exception:
                    _LOGGER.exception("External EV idle shutdown failed")
                finally:
                    self.pending = False
                    # A failed or unconfirmed OFF gets a fresh full delay.
                    self.refresh()

            self.cancel = self.later(self.delay, elapsed)

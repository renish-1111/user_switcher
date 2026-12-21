# * user_switcher/boot.py
from user_switcher.api import _can_switch, _has_employee


def extend_bootinfo(bootinfo):
	bootinfo.user_switcher_allowed = _can_switch()
	bootinfo.user_switcher_has_employee = bootinfo.user_switcher_allowed and _has_employee()

# Copyright (c) 2026, renish-1111 and Contributors
# See license.txt

# import frappe
try:
	from frappe.tests import IntegrationTestCase
except ImportError:  # Frappe 15
	from frappe.tests.utils import FrappeTestCase as IntegrationTestCase

# On IntegrationTestCase, the doctype test records and all
# link-field test record dependencies are recursively loaded
# Use these module variables to add/remove to/from that list
EXTRA_TEST_RECORD_DEPENDENCIES = []  # eg. ["User"]
IGNORE_TEST_RECORD_DEPENDENCIES = []  # eg. ["User"]


class IntegrationTestUserSwitchLog(IntegrationTestCase):
	"""
	Integration tests for UserSwitchLog.
	Use this class for testing interactions between multiple components.
	"""

	pass

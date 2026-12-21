// Groups (named sets of users) and the employee link on the avatar.
// Creates its own test users and group, and removes them afterwards.

const API = "user_switcher.api";
const GROUP = "Cypress group";
const USERS = [
	{ full_name: "Cy Group One", email: "cygroupone@example.com" },
	{ full_name: "Cy Group Two", email: "cygrouptwo@example.com" },
];

const cleanup = () => {
	cy.call(`${API}.delete_combo`, { name: GROUP });
	cy.call(`${API}.remove_test_users`, { users: USERS.map((u) => u.email), action: "delete" });
};

describe("Groups and employee link", () => {
	before(() => {
		cy.login();
		cy.visit("/app");
		cy.get("#us-floating-container", { timeout: 15000 }).should("exist");
		cy.window().then((win) => win.localStorage.removeItem("user_switcher_combo"));
		cleanup();
		USERS.forEach((u) =>
			cy.call(`${API}.create_test_user`, { full_name: u.full_name, email: u.email, roles: [], switch: 0 })
		);
	});

	after(() => {
		cy.window().then((win) => win.localStorage.removeItem("user_switcher_combo"));
		cleanup();
	});

	beforeEach(() => {
		cy.visit("/app");
		cy.get("#us-floating-container", { timeout: 15000 }).should("exist");
		cy.openUserSwitcher();
	});

	afterEach(() => {
		cy.closeUserSwitcher();
	});

	context("Groups", () => {
		it("creates a group in the side panel and lists only its users", () => {
			cy.get(".us-combos .us-combo-new").should("contain.text", "Group").click();
			cy.get("#us-floating-container").should("have.class", "us-panel-mode");
			cy.get(".us-panel .us-create-title").should("have.text", "New group");

			cy.get(".us-combo-name-input").type(GROUP);
			USERS.forEach((u) => {
				cy.get(".us-combo-user-search").clear().type(u.email.split("@")[0]);
				cy.get(`.us-combo-users input[value="${u.email}"]`).check();
			});
			cy.get(".us-combo-status").should("contain.text", "2");
			cy.get(".us-combo-save").click();

			cy.get("#us-floating-container").should("not.have.class", "us-panel-mode");
			cy.get(`.us-combo-chip[data-name="${GROUP}"]`).should("have.class", "active");
			cy.get(".us-list .us-item").should("have.length", 2);
			cy.get(".us-list .us-item").eq(0).should("have.attr", "data-name", USERS[0].email);
			cy.get(".us-list .us-item").eq(0).find("kbd.us-num").should("have.text", "1");
			// Inside a group the global pin star is hidden; numbers follow the group's order
			cy.get(".us-list .us-pin").first().should("not.be.visible");
		});

		it("reorders users by drag and keeps the new numbers", () => {
			cy.get(`.us-combo-chip[data-name="${GROUP}"]`).click();
			cy.intercept("POST", `**/${API}.save_combo*`).as("saveOrder");

			const dt = new DataTransfer();
			cy.get(".us-list .us-item[draggable=true]").eq(1).trigger("dragstart", { dataTransfer: dt });
			cy.get(".us-list .us-item").eq(0).then(($first) => {
				const y = $first[0].getBoundingClientRect().top + 2;
				cy.get(".us-list").trigger("dragover", { clientY: y, dataTransfer: dt });
				cy.get(".us-list").trigger("drop", { clientY: y, dataTransfer: dt });
			});
			cy.get(".us-list .us-item").eq(0).trigger("dragend", { dataTransfer: dt });

			cy.wait("@saveOrder").its("response.statusCode").should("eq", 200);
			cy.get(".us-list .us-item").eq(0).should("have.attr", "data-name", USERS[1].email);
			cy.get(".us-list .us-item").eq(0).find("kbd.us-num").should("have.text", "1");
		});

		it("edit panel won't save an empty name, and Esc closes it", () => {
			cy.get(`.us-combo-chip[data-name="${GROUP}"]`).click();
			cy.get(".us-combos .us-combo-edit").click();
			cy.get(".us-panel .us-create-title").should("have.text", "Edit group");
			cy.get(".us-combo-name-input").should("have.value", GROUP).clear();
			cy.get(".us-combo-save").click();
			// Still in the panel, with the name box focused
			cy.get("#us-floating-container").should("have.class", "us-panel-mode");
			cy.focused().should("have.class", "us-combo-name-input");
			cy.get("body").type("{esc}");
			cy.get("#us-floating-container").should("not.have.class", "us-panel-mode");
		});

		it("goes back to all users", () => {
			cy.get('.us-combo-chip[data-name=""]').click();
			cy.get('.us-combo-chip[data-name=""]').should("have.class", "active");
			cy.get(".us-list .us-pin").first().should("exist");
		});
	});

	context("Employee link on the avatar", () => {
		beforeEach(function () {
			cy.call(`${API}.get_context`, { limit: 1 }).then((r) => {
				if (!r.message.has_employee) this.skip();
			});
		});

		it("opens the link panel from the avatar without switching user", () => {
			cy.intercept("POST", `**/${API}.switch_to_user*`).as("switch");
			cy.get(".us-search input").type(USERS[0].email.split("@")[0]);
			cy.get(`.us-item[data-name="${USERS[0].email}"] .us-emp-link`).click();

			cy.get("#us-floating-container").should("have.class", "us-panel-mode");
			cy.get(".us-panel .us-create-title").should("have.text", "Link employee");
			cy.get(".us-emp-save").should("be.disabled");
			cy.get("@switch.all").should("have.length", 0);
			cy.get(".us-emp-cancel").click();
			cy.get("#us-floating-container").should("not.have.class", "us-panel-mode");
		});

		it("links an employee, shows the badge, then removes the link", function () {
			cy.call(`${API}.search_unlinked_employees`, { txt: "" }).then((r) => {
				if (!r.message.length) this.skip();
				const employee = r.message[0].name;

				cy.get(".us-search input").type(USERS[0].email.split("@")[0]);
				cy.get(`.us-item[data-name="${USERS[0].email}"] .us-emp-link`).click();
				cy.get(".us-emp-search").type(employee);
				cy.get(`.us-emp-list input[value="${employee}"]`).check();
				cy.get(".us-emp-save").should("not.be.disabled").click();

				cy.get(`.us-item[data-name="${USERS[0].email}"] .us-emp-link`).should("have.class", "is-linked");
				cy.get(`.us-item[data-name="${USERS[0].email}"] .us-item-email`).should("contain.text", employee);

				cy.get(`.us-item[data-name="${USERS[0].email}"] .us-emp-link`).click();
				cy.get(".us-emp-remove").click();
				cy.get(`.us-item[data-name="${USERS[0].email}"] .us-emp-link`).should("not.have.class", "is-linked");
			});
		});
	});
});

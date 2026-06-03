const {encryptPayload} = require('../utils/encrypt')

Cypress.Commands.add("loginWithUI", (email, password) => {
    cy.session([email, password], () => {
        cy.visit('http://localhost:3000/');

        cy.get('#username').should('be.visible').type(email);
        cy.get('#password').should('be.visible').type(password);
        cy.get('[data-test="login-btn"]').click();

        // Pastikan halaman sudah berubah setelah login
        cy.url().should('not.include', '/login');

        // Tunggu hingga token muncul di localStorage
        cy.window().should((win) => {
            
            expect(win.localStorage.getItem('token')).to.exist;
        });
    });
});

Cypress.Commands.add("loginViaAPI", (email, password) => {
    const loginData = {
      email: email,
      password: password,
    };
  
    const encryptedBody = encryptPayload(loginData);
  
    cy.request({
      method: "POST",
      url: "https://api-dev-essensial.assist.id/api/Externals/loginV2",
      body: encryptedBody,
      headers: {
        // Add any necessary headers here, e.g., Content-Type
        'Content-Type': 'application/json'
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      // Assuming the token is in response.body.data.token, adjust if necessary
      const token = response.body.data.token;
      localStorage.setItem("authToken", token);
    });
  });




Cypress.Commands.add('handleUncaughtExceptions', () => {
    Cypress.on('uncaught:exception', (err, runnable) => {
        // Prevent Cypress from failing the test on uncaught exceptions
        return false;
    });
});
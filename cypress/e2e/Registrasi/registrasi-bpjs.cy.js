describe('PENDAFTARAN PASIEN BPJS DARI MENU REGISTRASI', () => {
    beforeEach(() => {
        cy.session([], () => {
            cy.clearCookies();
            cy.clearLocalStorage();
        });
        
        cy.handleUncaughtExceptions();
        cy.loginWithUI('reyand.oneil@medicaboo.com', '12345678');
    });
    it('Registrasi Pasien Tunai', () => {
        cy.visit('http://localhost:3000/')
        cy.get('[data-test="sidebar-item-registrasi"]')
            .should('be.visible')
            .click()

        cy.get('#rjHeaderButton')
            .should('be.visible')
            .click()

        cy.get('#autoFocus')
            .should('be.visible')
            .click()
            .type('soleh')

        cy.get('#downshift-1-item-1')
            .should('be.visible')
            .click({ force: true })

        cy.get('#select-billPayer')
        .should('be.visible')
            .click({ force: true })
        
        // cy.get('#paymentMethodRegister')
        //     .trigger('click', { force: true });
          
        cy.get('.MuiSelect-root-1285 > #select-paymentMethod')
            .should('be.visible')
            .click({ force: true })
           
    

  
        // cy.get('[data-value="BPJS Kesehatan"]')
        
        // cy.get('#select-bpjsVisit')
        //     .should('be.visible')
        //     .click()

        // cy.get('[data-value="Kunjungan Sakit"]')
        //     .should('be.visible')
        //     .click({ force: true })

        // cy.get('#select-bpjsTreatment')
        //     .should('be.visible')
        //     .click()

        // cy.get('[data-value="Rawat Jalan"]')
        //     .should('be.visible')
        //     .click({ force: true})

        // // cy.get('.jss1531')
        // //     .should('be.visible')
        // //     .click()

        // cy.get('#select-lokasi').click({ force: true });



        // cy.get('[data-value="3250c85d-6ac8-4fe0-90e1-0a2d17054bdb"]')
        //     .should('be.visible')
        //     .click()

        // cy.get('.jss2040 > #select-poly')
        //     .should('be.visible')
        //     .click({ force: true });

        // cy.get('[data-value="63e9dc461d9473dd68619364"]')
        //     .should('be.visible')
        //     .click()

        // cy.get('#select-doctorName')
        //     .should('be.visible')
        //     .click()

        // cy.get('li[data-value]')
        //     .should('be.visible')
        //     .contains('drg. Dokter Edit 2 MMed(Paed)')
        //     .click()
        
        // cy.contains('button', 'Simpan')
        //     .should('be.visible')
        //     .click();

        // cy.intercept('POST', '**/api/Janjis/postAppointment').as('postAppointment');

        // cy.wait('@postAppointment').its('response.statusCode').should('eq', 200);

        // cy.get('[data-test="sidebar-item-registrasi"]')
        //     .should('be.visible')
        //     .click()

        // cy.get('input[placeholder="Nama Pasien, Nomor MR"]')
        //     .should('be.visible')
        //     .type('reyand');

    });
});
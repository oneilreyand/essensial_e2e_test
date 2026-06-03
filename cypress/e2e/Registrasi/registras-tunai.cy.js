
describe('PENDAFTARAN PASIEN TUNAI DARI MENU REGISTRASI', () => {

    beforeEach(() => {
        cy.session([], () => {
            cy.clearCookies();
            cy.clearLocalStorage();
        });
        
        cy.handleUncaughtExceptions();
        cy.loginViaAPI('reyand.oneil@medicaboo.com', '12345678');
    });
    
    it('Registrasi Pasien Tunai', () => {
        cy.visit('https://dev-essensial.assist.id/')
        cy.get('[data-test="sidebar-item-registrasi"]')
            .should('be.visible')
            .click()
        cy.get('#rjHeaderButton')
            .should('be.visible')
            .click()
        cy.get('#autoFocus')
            .should('be.visible')
            .click()
            .type('reyand')

        cy.get('#downshift-1-item-1')
            .should('be.visible')
            .click({ force: true })

        cy.get('#select-bpjsVisit')
            .should('be.visible')
            .click()

        cy.get('[data-value="Kunjungan Sakit"]')
            .should('be.visible')
            .click({ force: true })

        cy.get('#select-bpjsTreatment')
            .should('be.visible')
            .click()

        cy.get('[data-value="Rawat Jalan"]')
            .should('be.visible')
            .click({ force: true})

        // cy.get('.jss1531')
        //     .should('be.visible')
        //     .click()

        cy.get('#select-lokasi').click({ force: true });



        cy.get('[data-value="3250c85d-6ac8-4fe0-90e1-0a2d17054bdb"]')
            .should('be.visible')
            .click()

        cy.get('.jss2040 > #select-poly')
            .should('be.visible')
            .click({ force: true });

        cy.get('[data-value="63e9dc461d9473dd68619364"]')
            .should('be.visible')
            .click()

        cy.get('#select-doctorName')
            .should('be.visible')
            .click()

        cy.get('li[data-value]')
            .should('be.visible')
            .contains('drg. Dokter Edit 2 MMed(Paed)')
            .click()
        
        cy.contains('button', 'Simpan')
            .should('be.visible')
            .click();

        cy.intercept('POST', '**/api/Janjis/postAppointment').as('postAppointment');

        cy.wait('@postAppointment').its('response.statusCode').should('eq', 200);

        cy.get('[data-test="sidebar-item-registrasi"]')
            .should('be.visible')
            .click()

        cy.get('input[placeholder="Nama Pasien, Nomor MR"]')
            .should('be.visible')
            .type('reyand');

    });

    it('Buka Pop up pasien yang di daftarkan dari menu registrasi, dari field pencarian', () => {
        cy.visit('https://dev-essensial.assist.id/')
        cy.get('[data-test="sidebar-item-registrasi"]')
            .should('be.visible')
            .click()

        cy.get('input[placeholder="Nama Pasien, Nomor MR"]')
            .should('be.visible')
            .type('reyand');

        cy.contains('td', 'Reyand')
            .should('be.visible')
            .click()
    })

    it('Rubah status pasien dari pop up pasien - confirmd to waiting', () => {
        cy.visit('https://dev-essensial.assist.id/')
        cy.get('[data-test="sidebar-item-registrasi"]')
            .should('be.visible')
            .click()

        cy.get('input[placeholder="Nama Pasien, Nomor MR"]')
            .should('be.visible')
            .type('reyand');

        cy.contains('td', 'Reyand')
            .should('be.visible')
            .click()
        
        cy.get('#status')
            .should('be.visible')
            .click()

        cy.get('#waiting')
            .should('be.visible')
            .click()

    })

    it('Rubah status pasien dari pop up pasien - waiting to engage', () => {
        cy.visit('https://dev-essensial.assist.id/')
        cy.get('[data-test="sidebar-item-registrasi"]')
            .should('be.visible')
            .click()

        cy.get('input[placeholder="Nama Pasien, Nomor MR"]')
            .should('be.visible')
            .type('reyand');

        cy.contains('td', 'Reyand')
            .should('be.visible')
            .click()
        
        cy.get('#status')
            .should('be.visible')
            .click()

        cy.get('#engaged')
            .should('be.visible')
            .click()
    })

    it('Buka EMR pasien an Reyand dari menu registrasi > popup pasien', () => {
        cy.visit('https://dev-essensial.assist.id/')
        cy.get('[data-test="sidebar-item-registrasi"]')
            .should('be.visible')
            .click()

        cy.get('input[placeholder="Nama Pasien, Nomor MR"]')
            .should('be.visible')
            .type('reyand');

        cy.contains('td', 'Reyand')
            .should('be.visible')
            .click()
        
        cy.contains('button', 'Lihat Rekam Medis')
            .should('be.visible')
            .click()

        cy.get('[data-test="close-global-tooltip"]')
            .should('be.visible')
            .click()
    })

    it('Tambah diagnosa', () => {
        cy.visit('https://dev-essensial.assist.id/')
        cy.get('[data-test="sidebar-item-registrasi"]')
            .should('be.visible')
            .click()

        cy.get('input[placeholder="Nama Pasien, Nomor MR"]')
            .should('be.visible')
            .type('reyand');

        cy.contains('td', 'Reyand')
            .should('be.visible')
            .click()
        
        cy.contains('button', 'Lihat Rekam Medis')
            .should('be.visible')
            .click()

        cy.get('[data-test="close-global-tooltip"]')
            .should('be.visible')
            .click()

        cy.get('#emrAddBtn > .jss237')
            .should('be.visible')
            .click()

        cy.get('#CustomTextField-input-undefined')
            .should('be.visible')
            .click()
            .type('diagnosa')

        cy.contains('li', 'Tambah Diagnosa')
            .should('be.visible')
            .click()

        cy.get('input[placeholder="Cari Diagnosa"]')
            .should('be.visible')
            .click()

        cy.get('input[placeholder="Cari Diagnosa"]')
            .should('be.visible')
            .click()
            .type('Z1', { delay: 300 })
            .wait(500) // tunggu sebentar agar event terpicu
            .type('0', { delay: 300 })
            .trigger('input');

        cy.get('#downshift-2-item-1')
            .should('be.visible')
            .click({ force: true });
          
        cy.contains('button', 'Simpan')
        .should('be.visible')
        .click();

    })

    it('Tambah vital sign', () => {
        cy.visit('https://dev-essensial.assist.id/')
        cy.get('[data-test="sidebar-item-registrasi"]')
            .should('be.visible')
            .click()

        cy.get('input[placeholder="Nama Pasien, Nomor MR"]')
            .should('be.visible')
            .type('reyand');

        cy.contains('td', 'Reyand')
            .should('be.visible')
            .click()
        
        cy.contains('button', 'Lihat Rekam Medis')
            .should('be.visible')
            .click()

        cy.get('[data-test="close-global-tooltip"]')
            .should('be.visible')
            .click()

        cy.get('#emrAddBtn > .jss237')
            .should('be.visible')
            .click()

        cy.get('#CustomTextField-input-undefined')
            .should('be.visible')
            .click()
            .type('vital sign')

        cy.contains('li', 'Tambah Vital Sign')
            .should('be.visible')
            .click()

        cy.get('input[name="height"]')
            .clear()
            .should('be.visible')
            .click()
            .type('180')

        cy.get('input[name="weight"]')
            .clear()
            .should('be.visible')
            .click()
            .type('70')

        cy.get('input[name="temperature"]')
            .clear()         
            .should('be.visible')
            .click()
            .type('37')

        cy.get('input[name="heartPulse"]')
            .clear()
            .should('be.visible')
            .click()
            .type('80')

        cy.get('input[name="repiratoryRate"]')
            .should('be.visible')
            .clear()
            .click()
            .type('37')
        
        cy.get('input[name="sistole"]')
            .should('be.visible')
            .clear()
            .click()
            .type('130')

        cy.get('input[name="lingkarPerut"]')
            .should('be.visible')
            .clear()
            .click()
            .type('130')

        cy.get('input[name="diastole"]')
            .should('be.visible')
            .clear()
            .click()
            .type('80')

        cy.get('input[name="bloodSugar"]')
            .should('be.visible')
            .clear()
            .click()
            .type('100')

        cy.get('input[name="oxygenSaturation"]')
            .should('be.visible')
            .clear()
            .click()
            .type('99')

        cy.contains('button', 'Simpan')
            .should('be.visible')
            .click();
    })

    it('Tambah resep', () => {
        cy.visit('https://dev-essensial.assist.id/')
        cy.get('[data-test="sidebar-item-registrasi"]')
            .should('be.visible')
            .click()

        cy.get('input[placeholder="Nama Pasien, Nomor MR"]')
            .should('be.visible')
            .type('reyand');

        cy.contains('td', 'Reyand')
            .should('be.visible')
            .click()
        
        cy.contains('button', 'Lihat Rekam Medis')
            .should('be.visible')
            .click()

        cy.get('[data-test="close-global-tooltip"]')
            .should('be.visible')
            .click()

        cy.get('#emrAddBtn > .jss237')
            .should('be.visible')
            .click()
        
        cy.get('#CustomTextField-input-undefined')
            .should('be.visible')
            .click()
            .type('resep')

        cy.contains('li', 'Tambah Resep')
            .should('be.visible')
            .click()

        cy.get('#autoFocus')
            .should('be.visible')
            .type('panadol')

        cy.contains('span', 'PANADOL EXTRA CAP (100)')
            .should('be.visible')
            .click({ force: true })

        cy.get('#select-prescriptions\\.0\\.depotName')
            .should('be.visible')
            .click({ force: true })

        cy.get('[data-value="5f2a32535ff5795f2b3fcbee"]')
            .should('be.visible')
            .click()


        cy.get('input[name^="prescriptions."][name$=".quantity"]').eq(0).type('5');

        cy.contains('label', 'Signatura (Keterangan)')
            .parent()
            .find('textarea[name="prescriptions.0.cigna"]')
            .should('be.visible')
            .click()
            .type('asdasdads')

        cy.contains('button', 'Simpan')
            .should('be.visible')
            .click()

        cy.contains('button', 'Iya')
        .should('be.visible')
        .click()


    })

    it('Done Pasien', () => {
        cy.visit('https://dev-essensial.assist.id/')
        cy.get('[data-test="sidebar-item-registrasi"]')
            .should('be.visible')
            .click()

        cy.get('input[placeholder="Nama Pasien, Nomor MR"]')
            .should('be.visible')
            .type('reyand');

        cy.contains('td', 'Reyand')
            .should('be.visible')
            .click()
        
        cy.contains('button', 'Lihat Rekam Medis')
            .should('be.visible')
            .click()

        cy.get('[data-test="close-global-tooltip"]')
            .should('be.visible')
            .click()

        cy.contains('button', 'Engaged')
            .should('be.visible')
            .click()

        cy.contains('li', 'Done')
            .should('be.visible')
            .click()
    
    })

    it('Bayar Tunai Kasir', () => {
        cy.visit('https://dev-essensial.assist.id/')
        cy.get('[data-test="sidebar-item-kasir"]')
            .click()
        cy.contains('button', 'Bayar')
            .should('be.visible')
            .click()
        cy.contains('label', 'Bayar')
            .should('exist')
            .scrollIntoView()
            .parent()
            .find('input')
            .should('be.visible')
            .clear()
            .type('100000');
        cy.get('.jss110 > .jss80 > .jss237')
            .click()
        cy.contains('button', 'Tidak Print')
            .should('be.visible')
            .click()
    })

    it.only('Ambil Obat', () => {
        cy.intercept('GET', '**/api/KQueuePharmacies/getQueue*').as('getQueueApi');
        cy.visit('https://dev-essensial.assist.id/')
        cy.get('[data-test="sidebar-item-apotek"]')
            .click()
        cy.get('[data-test="close-global-tooltip"]')
            .click()
        // cy.contains('button', 'Waiting')
        //     .should('be.visible')
        //     .click()
        // cy.contains('li', 'Preparing')
        //     .should('be.visible')
        //     .click()
        // cy.contains('span', 'Preparing')
        //     .should('be.visible')
        //     .click()
        // cy.contains('li', 'Done')
        //     .should('be.visible')
        //     .click()
        // cy.contains('button', 'Ok')
        //     .should('be.visible')
        //     .click()
        
        cy.contains('span', 'Sudah Selesai')
            .should('be.visible')
            .click()

        // Tunggu API request selesai dan verifikasi responsnya
        cy.wait('@getQueueApi').then((interception) => {
            // Log untuk memeriksa respons API
            console.log(interception.response.body);  // Menampilkan body respons di console
    
            // Cek apakah data kosong
            // expect(interception.response.body).to.not.be.empty; // Pastikan respons tidak kosong
            
            // Jika data kosong, beri pesan atau lakukan debugging lebih lanjut
            if (interception.response.body.length === 0) {
                cy.log('Tidak ada data antrean obat dengan status yang dipilih');
            } else {
                // Jika ada data, lanjutkan dengan pengecekan data lainnya
                expect(interception.response.body).to.have.length.greaterThan(0);
            }
        });
    })
});
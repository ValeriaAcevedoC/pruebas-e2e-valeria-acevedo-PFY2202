describe('Rumbo Sur - Pruebas E2E', () => {
  it('E2E 01 - Visualizar los destinos turísticos', () => {
    cy.visit('./#/destinos')

    cy.contains('h1', 'Destinos de viaje')
      .should('be.visible')

    cy.contains('San Pedro de Atacama')
      .should('be.visible')

    cy.contains('Santiago')
      .should('be.visible')

    cy.contains('Torres del Paine')
      .should('be.visible')

    cy.contains('Valle de la Luna')
      .should('be.visible')

    cy.contains('button', 'Actualizar destinos')
      .should('be.visible')
  })

  it('E2E 02 - Navegar al detalle de un destino', () => {
    cy.visit('./#/destinos')

    cy.contains('h2', 'San Pedro de Atacama')
      .should('be.visible')

    cy.contains('a', 'Ver vuelos y hoteles')
      .click()

    cy.location('hash')
      .should('eq', '#/destinos/atacama')

    cy.contains('h1', 'Vuelos y hoteles')
      .should('be.visible')

    cy.contains('a', 'Volver a destinos')
      .should('be.visible')
      .click()

    cy.location('hash')
      .should('eq', '#/destinos')

    cy.contains('h1', 'Destinos de viaje')
      .should('be.visible')
  })

  it('E2E 03 - Consultar vuelos y hoteles disponibles', () => {
    cy.visit('./#/destinos')

    cy.contains('a', 'Ver vuelos y hoteles')
      .click()

    cy.contains('h1', 'Vuelos y hoteles')
      .should('be.visible')

    cy.contains('h2', 'Vuelos')
      .should('be.visible')

    cy.contains('h2', 'Hoteles')
      .should('be.visible')

    cy.contains('Aerovía Sur')
      .should('be.visible')

    cy.contains('Santiago → Calama')
      .should('be.visible')

    cy.contains('Precio por persona')
      .should('be.visible')

    cy.contains('6 asientos disponibles')
      .should('be.visible')

    cy.contains('Posada del Salar')
      .should('be.visible')

    cy.contains('Precio por noche')
      .should('be.visible')

    cy.contains('3 habitaciones disponibles')
      .should('be.visible')
  })

  it('E2E 04 - Recuperarse de un error y reintentar', () => {
    cy.visit('./#/destinos', {
      onBeforeLoad(win) {
        win.sessionStorage.setItem(
          'fallarDestinosUnaVez',
          'true'
        )
      },
    })

    cy.contains(
      'El servidor no pudo cargar los destinos. Intenta nuevamente.'
    ).should('be.visible')

    cy.contains('button', 'Reintentar')
      .should('be.visible')
      .click()

    cy.contains('San Pedro de Atacama')
      .should('be.visible')

    cy.contains('Santiago')
      .should('be.visible')

    cy.contains('Torres del Paine')
      .should('be.visible')

    cy.contains(
      'El servidor no pudo cargar los destinos. Intenta nuevamente.'
    ).should('not.exist')
  })
})
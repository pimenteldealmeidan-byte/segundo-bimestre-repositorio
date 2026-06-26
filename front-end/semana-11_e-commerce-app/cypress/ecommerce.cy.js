describe('Fluxo de Interação no E-commerce', () => {

    it('Deve carregar a lista de produtos', () => {
  
      cy.visit('http://localhost:3000');
  
      cy.get('#products-list li')
        .should('have.length', 3);
  
    });
  
  
    it('Deve exibir os botões de adicionar ao carrinho', () => {
  
      cy.visit('http://localhost:3000');
  
      cy.get('#products-list li button')
        .should('contain', 'Adicionar ao Carrinho');
  
    });
  
  
    it('Deve adicionar um item ao carrinho', () => {
  
      cy.visit('http://localhost:3000');
  
      cy.get('#cart-count')
        .should('contain', '0 itens');
  
      cy.get('#products-list li')
        .first()
        .find('button')
        .click();
  
      cy.get('#cart-count')
        .should('contain', '1 itens');
  
    });
  
  
    it('Deve adicionar dois itens ao carrinho', () => {
  
      cy.visit('http://localhost:3000');
  
      cy.get('#products-list li')
        .eq(0)
        .find('button')
        .click();
  
      cy.get('#products-list li')
        .eq(1)
        .find('button')
        .click();
  
      cy.get('#cart-count')
        .should('contain', '2 itens');
  
    });
  
  });
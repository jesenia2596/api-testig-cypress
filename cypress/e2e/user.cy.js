describe("CRUD Usuario - PetStore API", () => {

    const username = "user_" + Date.now();
    const updatedName = "UpdatedName";
    const updatedEmail = "updated@email.com";
  
    it("Crear usuario", () => {
      cy.request({
        method: "POST",
        url: "/user",
        body: {
          id: 0,
          username: username,
          firstName: "Test",
          lastName: "User",
          email: "test@email.com",
          password: "123456",
          phone: "123456789",
          userStatus: 1
        }
      }).then((response) => {
        expect(response.status).to.eq(200);
      });
    });
  
    it("Buscar usuario creado", () => {
      cy.request(`/user/${username}`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.username).to.eq(username);
      });
    });
  
    it("Actualizar nombre y correo", () => {
      cy.request({
        method: "PUT",
        url: `/user/${username}`,
        body: {
          id: 0,
          username: username,
          firstName: updatedName,
          lastName: "User",
          email: updatedEmail,
          password: "123456",
          phone: "123456789",
          userStatus: 1
        }
      }).then((response) => {
        expect(response.status).to.eq(200);
      });
    });
  
    it("Buscar usuario actualizado", () => {
      cy.request(`/user/${username}`).then((response) => {
        expect(response.status).to.eq(200);
      });
    });
  
    it("Eliminar usuario", () => {
      cy.request({
        method: "DELETE",
        url: `/user/${username}`
      }).then((response) => {
        expect(response.status).to.eq(200);
      });
    });
  
  });
describe("Users API", () => {
  it("gets all users", () => {
    cy.request({
      method: "GET",
      url: "/users",
    }).then((response) => {
      console.log("GET /users", response.status, response.body)
      expect(response.status).to.equal(200)
      expect(response.body).to.be.an("array").and.not.be.empty

      const user = response.body[0]
      expect(user).to.have.property("id")
      expect(user).to.have.property("username")
      expect(user).to.have.property("email")
    })
  })

  it("gets a user by id", () => {
    cy.request({
      method: "GET",
      url: "/users/1",
    }).then((response) => {
      console.log("GET /users/1", response.status, response.body)
      expect(response.status).to.equal(200)
      expect(response.body).to.have.property("id", 1)
      expect(response.body).to.have.property("username")
    })
  })

  it("creates a user", () => {
    const payload = {
      username: "test_user",
      email: "test_user@example.com",
      password: "test1234",
    }

    cy.request({
      method: "POST",
      url: "/users",
      body: payload,
    }).then((response) => {
      console.log("POST /users", response.status, response.body)
      expect([200, 201]).to.include(response.status)
      expect(response.body).to.have.property("id")
    })
  })

  it("updates a user", () => {
    const payload = {
      username: "updated_user",
      email: "updated_user@example.com",
      password: "updated1234",
    }

    cy.request({
      method: "PUT",
      url: "/users/1",
      body: payload,
    }).then((response) => {
      console.log("PUT /users/1", response.status, response.body)
      expect(response.status).to.equal(200)
      expect(response.body).to.have.property("username", payload.username)
    })
  })

  it("deletes a user", () => {
    cy.request({
      method: "DELETE",
      url: "/users/1",
    }).then((response) => {
      console.log("DELETE /users/1", response.status, response.body)
      expect(response.status).to.equal(200)
      expect(response.body).to.have.property("id")
    })
  })
})

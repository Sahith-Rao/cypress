describe("Auth API", () => {
  it("logs in with valid credentials", () => {
    const payload = {
      username: "mor_2314",
      password: "83r5^_",
    }

    cy.request({
      method: "POST",
      url: "/auth/login",
      body: payload,
    }).then((response) => {
      cy.log("POST /auth/login", response.status, response.body)
      expect([200, 201]).to.include(response.status)
      expect(response.body).to.have.property("token")
      expect(response.body.token).to.be.a("string").and.not.be.empty
    })
  })

  it("rejects invalid credentials", () => {
    const payload = {
      username: 314,
      password: "wrong_password",
    }

    cy.request({
      method: "POST",
      url: "/auth/login",
      body: payload,
      failOnStatusCode: false,
    }).then((response) => {
      cy.log("POST /auth/login (invalid)", response.status, response.body)
      expect([400, 401]).to.include(response.status)
    })
  })
})

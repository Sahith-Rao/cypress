describe("Carts API", () => {
  it("gets all carts", () => {
    cy.request({
      method: "GET",
      url: "/carts",
    }).then((response) => {
      cy.log("GET /carts", response.status, response.body)
      expect(response.status).to.equal(200)
      expect(response.body).to.be.an("array").and.not.be.empty

      const cart = response.body[0]
      expect(cart).to.have.property("id")
      expect(cart).to.have.property("userId")
      expect(cart).to.have.property("products").and.be.an("array")
    })
  })

  it("gets a cart by id", () => {
    cy.request({
      method: "GET",
      url: "/carts/1",
    }).then((response) => {
      cy.log("GET /carts/1", response.status, response.body)
      expect(response.status).to.equal(200)
      expect(response.body).to.have.property("id", 1)
      expect(response.body).to.have.property("products").and.be.an("array")
    })
  })

  it("gets carts by user id", () => {
    cy.request({
      method: "GET",
      url: "/carts/user/1",
    }).then((response) => {
      console.log("GET /carts/user/1", response.status, response.body)
      cy.log(`GET /carts/user/1 ${response.status}`)
      cy.log(JSON.stringify(response.body))
      expect(response.status).to.equal(200)
      expect(response.body).to.be.an("array")
    })
  })

  it("gets carts in a date range", () => {
    const start = "2019-12-10"
    const end = "2020-01-10"

    cy.request({
      method: "GET",
      url: `/carts?startdate=${start}&enddate=${end}`,
    }).then((response) => {
      console.log("GET /carts?startdate&enddate", response.status, response.body)
      cy.log(`GET /carts?startdate=${start}&enddate=${end} ${response.status}`)
      cy.log(JSON.stringify(response.body))
      expect(response.status).to.equal(200)
      expect(response.body).to.be.an("array")
    })
  })

  it("creates a cart", () => {
    const payload = {
      userId: 1,
      products: [{ productId: 1, quantity: 2 }],
    }

    cy.request({
      method: "POST",
      url: "/carts",
      body: payload,
    }).then((response) => {
      cy.log("POST /carts", response.status, response.body)
      expect([200, 201]).to.include(response.status)
      expect(response.body).to.have.property("id")
      expect(response.body).to.have.property("userId", payload.userId)
      expect(response.body).to.have.property("products").and.be.an("array")
    })
  })

  it("updates a cart", () => {
    const payload = {
      userId: 1,
      products: [{ productId: 2, quantity: 1 }],
    }

    cy.request({
      method: "PUT",
      url: "/carts/1",
      body: payload,
    }).then((response) => {
      cy.log("PUT /carts/1", response.status, response.body)
      expect(response.status).to.equal(200)
      expect(response.body).to.have.property("id", 1)
      expect(response.body).to.have.property("products").and.be.an("array")
    })
  })

  it("deletes a cart", () => {
    cy.request({
      method: "DELETE",
      url: "/carts/1",
    }).then((response) => {
      cy.log("DELETE /carts/1", response.status, response.body)
      expect(response.status).to.equal(200)
      expect(response.body).to.have.property("id")
    })
  })
})

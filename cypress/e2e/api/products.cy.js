describe("Products API", () => {
  it("gets all products", () => {
    cy.request({
      method: "GET",
      url: "/products",
    }).then((response) => {
      console.log("GET /products", response.status, response.body)
      expect(response.status).to.equal(200)
      expect(response.body).to.be.an("array").and.not.be.empty

      const product = response.body[0]
      expect(product).to.have.property("id")
      expect(product).to.have.property("title")
      expect(product).to.have.property("price")
      expect(product).to.have.property("description")
      expect(product).to.have.property("category")
      expect(product).to.have.property("image")
    })
  })

  it("gets limited products", () => {
    cy.request({
      method: "GET",
      url: "/products?limit=5",
    }).then((response) => {
      console.log("GET /products?limit=5", response.status, response.body)
      cy.log(`GET /products?limit=5 ${response.status}`)
      cy.log(JSON.stringify(response.body))
      expect(response.status).to.equal(200)
      expect(response.body).to.be.an("array")
      expect(response.body.length).to.be.at.most(5)
    })
  })

  it("sorts products descending", () => {
    cy.request({
      method: "GET",
      url: "/products?sort=desc",
    }).then((response) => {
      cy.log(`GET /products?sort=desc ${response.status}`)
      cy.log(JSON.stringify(response.body))
      expect(response.status).to.equal(200)
      expect(response.body).to.be.an("array").and.not.be.empty

      const ids = response.body.map((product) => product.id)
      const sortedIds = [...ids].sort((a, b) => b - a)
      expect(ids).to.deep.equal(sortedIds)
    })
  })

  it("gets all categories", () => {
    cy.request({
      method: "GET",
      url: "/products/categories",
    }).then((response) => {
      console.log("GET /products/categories", response.status, response.body)
      cy.log(`GET /products/categories ${response.status}`)
      cy.log(JSON.stringify(response.body))
      expect(response.status).to.equal(200)
      expect(response.body).to.be.an("array").and.not.be.empty
    })
  })


  it("gets a product by id", () => {
    cy.request({
      method: "GET",
      url: "/products/1",
    }).then((response) => {
      console.log("GET /products/1", response.status, response.body)
      expect(response.status).to.equal(200)
      expect(response.body).to.have.property("id", 1)
      expect(response.body).to.have.property("title")
    })
  })

  it("creates a product", () => {
    const payload = {
      title: "Test product",
      price: 19.99,
      description: "API test product",
      category: "electronics",
      image: "https://example.com/image.png",
    }

    cy.request({
      method: "POST",
      url: "/products",
      body: payload,
    }).then((response) => {
      console.log("POST /products", response.status, response.body)
      expect([200, 201]).to.include(response.status)
      expect(response.body).to.have.property("id")
      expect(response.body).to.have.property("title", payload.title)
      expect(response.body).to.have.property("price")
    })
  })

  it("updates a product", () => {
    const payload = {
      title: "Updated product",
      price: 29.99,
      description: "Updated via API",
      category: "electronics",
      image: "https://example.com/updated.png",
    }

    cy.request({
      method: "PUT",
      url: "/products/1",
      body: payload,
    }).then((response) => {
      console.log("PUT /products/1", response.status, response.body)
      expect(response.status).to.equal(200)
      expect(response.body).to.have.property("id", 1)
      expect(response.body).to.have.property("title", payload.title)
    })
  })

  it("deletes a product", () => {
    cy.request({
      method: "DELETE",
      url: "/products/1",
    }).then((response) => {
      console.log("DELETE /products/1", response.status, response.body)
      expect(response.status).to.equal(200)
      expect(response.body).to.have.property("id")
    })
  })
})

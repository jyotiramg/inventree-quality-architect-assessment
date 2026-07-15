Feature: InvenTree Parts API Contract and CRUD Verification

  Background:
    * url baseUrl
    # Basic Auth header is set globally in karate-config.js
    * def createPayload = read('classpath:payloads/create-part.json')
    * def partSchema = read('classpath:schemas/part-schema.json')

  Scenario: Verify Unauthorized Access when Basic Auth is missing
    Given path 'part/'
    # Clear authorization header for this request
    And configure headers = { Authorization: null }
    When method get
    Then status 401
    And match response.detail == 'Authentication credentials were not provided.'

  Scenario: Create a Part, Get details, and Delete it (CRUD Cycle)
    # 1. Create a Part
    Given path 'part/'
    And request createPayload
    When method post
    Then status 201
    And match response.name == createPayload.name
    And match response.IPN == createPayload.IPN
    # Validate contract using external schema
    And match response == partSchema
    * def partId = response.pk

    # 2. Retrieve the Created Part
    Given path 'part', partId, ''
    When method get
    Then status 200
    And match response.pk == partId
    And match response.name == createPayload.name

    # 3. Delete the Part
    Given path 'part', partId, ''
    When method delete
    Then status 204

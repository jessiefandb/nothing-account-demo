require('dotenv').config()
const InMemoryCache = require("apollo-cache-inmemory").InMemoryCache
const ApolloClient = require("apollo-client").ApolloClient
const PrismicLink = require("apollo-link-prismic").PrismicLink

const client = new ApolloClient({
  link: PrismicLink({
    uri: process.env.PRISMIC_GRAPHQL_ENDPOINT,
    accessToken: process.env.PRISMIC_ACCESSTOKEN
  }),
  cache: new InMemoryCache({
    // resultCaching: false
  })
})

module.exports = client
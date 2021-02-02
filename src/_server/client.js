require('dotenv').config()
const InMemoryCache = require("apollo-cache-inmemory").InMemoryCache
const IntrospectionFragmentMatcher = require("apollo-cache-inmemory").IntrospectionFragmentMatcher
const ApolloClient = require("apollo-client").ApolloClient
const PrismicLink = require("apollo-link-prismic").PrismicLink
const pageQuerySchema = require('../schemas/page.json')
const accountQuerySchema = require('../schemas/account.json')
const loginQuerySchema = require('../schemas/log_in.json')

// https://github.com/apollographql/react-apollo/issues/756
const fragmentMatcher = new IntrospectionFragmentMatcher({
  introspectionQueryResultData: {
    __schema: {
      types: [ pageQuerySchema, accountQuerySchema, loginQuerySchema ]
    }
  }
})
const cache = new InMemoryCache({ fragmentMatcher })

const client = new ApolloClient({
  link: PrismicLink({
    uri: process.env.PRISMIC_GRAPHQL_ENDPOINT,
    accessToken: process.env.PRISMIC_ACCESSTOKEN
  }),
  cache: cache
})

module.exports = client

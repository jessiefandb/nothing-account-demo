require('dotenv').config()
// https://www.apollographql.com/docs/react/migrating/apollo-client-3-migration/#using-apollo-client-without-react
const ApolloClient = require('@apollo/client/core').ApolloClient
const PrismicLink = require('apollo-link-prismic').PrismicLink
const cache = require('./cache')

global.client = global.client || new ApolloClient({
  link: PrismicLink({
    uri: process.env.PRISMIC_GRAPHQL_ENDPOINT,
    accessToken: process.env.PRISMIC_ACCESSTOKEN
  }),
  cache: cache
})

module.exports = global.client

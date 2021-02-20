require('dotenv').config()
const fetch = require('node-fetch')

module.exports = async () => {
  const query = encodeURI(`query {
    __schema {
      types {
        kind
        name
        possibleTypes {
          name
        }
      }
    }
  }`)

  const info = await fetch(process.env.PRISMIC_APIV2_ENDPOINT).then(res => res.json())

  let ref = ''
  for (let i = 0; i < info.refs.length; i++) {
    ref = info.refs[i].isMasterRef ? info.refs[i].ref : ref
  }

  return await fetch(process.env.PRISMIC_GRAPHQL_ENDPOINT + '?query=' + query, {
    method: 'GET',
    headers: {
      'Prismic-ref': ref,
      Authorization: process.env.PRISMIC_ACCESSTOKEN
    }
  })
    .then(response => {
      return response.json()
    })
    .then(result => {
      const possibleTypes = {}
      result.data.__schema.types.forEach(supertype => {
        if (supertype.possibleTypes) {
          possibleTypes[supertype.name] =
            supertype.possibleTypes.map(subtype => subtype.name)
        }
      })

      console.log(possibleTypes)

      return possibleTypes
    })
}

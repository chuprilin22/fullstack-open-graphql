const { ApolloServer } = require('@apollo/server')
const { startStandaloneServer } = require('@apollo/server/standalone')
const mongoose = require('mongoose')
const jwt = require('jsonwebtoken')
const User = require('./models/user')
const typeDefs = require('./schema')
const resolvers = require('./resolvers')

const start = async () => {
  if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
    throw new Error('Set MONGODB_URI and JWT_SECRET before starting the server')
  }
  await mongoose.connect(process.env.MONGODB_URI)

  const server = new ApolloServer({ typeDefs, resolvers })
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
    context: async ({ req }) => {
      const authorization = req.headers.authorization || ''
      const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : null
      if (!token) return { currentUser: null }
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        return { currentUser: await User.findById(decoded.id) }
      } catch {
        return { currentUser: null }
      }
    },
  })
  console.log(`Server ready at ${url}`)
}

start().catch((error) => {
  console.error(error)
  process.exitCode = 1
})

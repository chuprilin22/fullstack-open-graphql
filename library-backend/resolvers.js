const { GraphQLError } = require('graphql')
const jwt = require('jsonwebtoken')
const Author = require('./models/author')
const Book = require('./models/book')
const User = require('./models/user')

const requireUser = (context) => {
  if (!context.currentUser) {
    throw new GraphQLError('Not authenticated', { extensions: { code: 'UNAUTHENTICATED' } })
  }
}

const asInputError = (error) => {
  if (error.name === 'ValidationError' || error.code === 11000) {
    throw new GraphQLError(error.message, { extensions: { code: 'BAD_USER_INPUT' } })
  }
  throw error
}

module.exports = {
  Query: {
    bookCount: () => Book.countDocuments().exec(),
    authorCount: () => Author.countDocuments().exec(),
    allAuthors: () => Author.find({}).exec(),
    allBooks: async (_root, { author, genre }) => {
      const filter = {}
      if (author) {
        const authorDoc = await Author.findOne({ name: author })
        if (!authorDoc) return []
        filter.author = authorDoc._id
      }
      if (genre) filter.genres = genre
      return Book.find(filter).exec()
    },
    me: (_root, _args, context) => context.currentUser || null,
  },
  Author: {
    bookCount: (author) => Book.countDocuments({ author: author._id }).exec(),
  },
  Book: {
    author: (book) => Author.findById(book.author).exec(),
  },
  Mutation: {
    addBook: async (_root, args, context) => {
      requireUser(context)
      try {
        let author = await Author.findOne({ name: args.author })
        if (!author) author = await Author.create({ name: args.author })
        if (await Book.exists({ title: args.title })) {
          throw new GraphQLError('Book title already exists', { extensions: { code: 'BAD_USER_INPUT' } })
        }
        return await Book.create({
          title: args.title,
          published: args.published,
          genres: args.genres,
          author: author._id,
        })
      } catch (error) {
        if (error instanceof GraphQLError) throw error
        asInputError(error)
      }
    },
    editAuthor: async (_root, { name, setBornTo }, context) => {
      requireUser(context)
      try {
        return await Author.findOneAndUpdate(
          { name }, { born: setBornTo }, { returnDocument: 'after', runValidators: true },
        )
      } catch (error) {
        asInputError(error)
      }
    },
    createUser: async (_root, args) => {
      try {
        return await User.create(args)
      } catch (error) {
        asInputError(error)
      }
    },
    login: async (_root, { username, password }) => {
      const user = await User.findOne({ username })
      if (!user || password !== 'secret') {
        throw new GraphQLError('Invalid username or password', { extensions: { code: 'BAD_USER_INPUT' } })
      }
      if (!process.env.JWT_SECRET) throw new GraphQLError('Server is missing JWT_SECRET')
      return { value: jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' }) }
    },
    _resetDatabase: async () => {
      if (process.env.NODE_ENV !== 'test') {
        throw new GraphQLError('_resetDatabase is only available in test mode')
      }
      await Author.deleteMany({})
      await Book.deleteMany({})
      await User.deleteMany({})
      return true
    },
  },
}

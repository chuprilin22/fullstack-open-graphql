# Full Stack Open: GraphQL exercises

Exercise repository for the University of Helsinki Full Stack Open GraphQL course.
The starting files come from [fullstack-hy2020/fs-graphql](https://github.com/fullstack-hy2020/fs-graphql), as requested by the course.

## Progress

- Chapter 2: library backend queries and mutations implemented.
- Chapter 3: React views, adding books and editing authors implemented.
- Chapter 4: MongoDB models, validation, login and authenticated mutations implemented; course tests pass locally.
- Chapter 5: browser login, genre filtering and recommendations implemented; course browser tests pass locally.
- Later chapters: in progress.

## AI use

AI assistance was used to implement and check the chapter 2 GraphQL resolvers and schema, the chapter 3 React interface, the chapter 4 database and authentication changes, and the chapter 5 login and filtering interface. The backend was verified against the course examples with live GraphQL requests. The frontend was checked with a build, lint, and a local browser run that added a book and edited an author. The chapter 4 and 5 course tests pass locally. Later exercises will be documented as they are completed.

The database version needs `MONGODB_URI` and `JWT_SECRET` environment variables to run locally. No secrets are stored in this repository.

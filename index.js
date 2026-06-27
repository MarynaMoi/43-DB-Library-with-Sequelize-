const db = require('./src/db/models')

const dbCheck = async () => {
  try {
    await db.sequelize.authenticate()
    console.log('Connection successfully')
  } catch (er) {
    console.log('Cannot connect to DB')
  }
}
 dbCheck()

const dropTable = async () => {
  try {
    await db.Author.drop()
    console.log('Table dropped')
  } catch (er) {
    console.log('Cannot drop table')
  }
}

//dropTable()

const createTable = async () => {
  try {
    await db.Author.sync()
    console.log('Table sync')
  } catch (er) {
    console.log('Cannot sync table')
  }
}

//createTable()

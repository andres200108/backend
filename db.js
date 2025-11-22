import {createPool} from 'mysql2/promise'

export const pool=createPool({
	host:'10.23.102.171',
	user:'usr_usuario',
	password:'Ucc2025*',
	database:'blog',


})


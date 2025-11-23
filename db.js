import {createPool} from 'mysql2/promise'

export const pool=createPool({
	host:'10.70.132.109',  //IP SERVIDOR BASE DE DATOS MYSQl
	user:'usr_usuario',
	password:'Ucc2025*',
	database:'blog',


})


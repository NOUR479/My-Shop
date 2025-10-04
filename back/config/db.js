const {Pool}=require('pg');

const pool=new Pool ({
    user: 'postgres',
    host: 'localhost',
    database: 'nourshop',
    password: '0000',
    port: 5432
    });

    pool.connect()
        .then(()=>console.log("Connerté a PG!"))
        .catch((err)=>console.log(err));

    module.exports=pool;


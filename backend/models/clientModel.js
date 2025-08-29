import {query} from  "../config/db.js"


export const getclients=async()=>{
    const {rows} =await query("SELECT * FROM  client_tb")
    return rows;
};

export const getClientById=async(id)=>{
    const {rows}=await query("SELECT * FROM client_tb WHERE id=$1",[id])
    return rows[0]
};

export const createClient=async(clientData)=>{
    const {name,email,job,rate,isActive=true}=clientData;
    const {rows}=await query(
        `INSERT INTO client_tb(name,email,job,rate,isActive)VALUES($1,$2,$3,$4,$5) RETURNING*`,
        [name,email,job,rate,isActive]
    );
    return rows[0]
}


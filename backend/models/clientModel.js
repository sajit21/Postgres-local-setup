import {query} from  "../config/db.js"


export const getClients=async()=>{
    const {rows} =await query("SELECT * FROM  client_tb")
    return rows;
};

// export const getClientById=async(id)=>{
//     const {rows}=await query("SELECT * FROM client_tb WHERE id=$1",[id])
//     return rows[0]
// };

export const createClient=async(clientData)=>{
    const {name,email,job,rate,isActive=true}=clientData;
    const {rows}=await query(
        `INSERT INTO client_tb(name,email,job,rate,isActive)VALUES($1,$2,$3,$4,$5) RETURNING*`,
        [name,email,job,rate,isActive]
    );
    return rows[0]
}

//  export const  update=async(id, clientData) =>{
//       const { name, email, job, rate, isActive } = clientData;
//     const {rows} = await query(
//       `UPDATE client_tb
//        SET name=$1, email=$2, job=$3, rate=$4, isActive=$5
//        WHERE id=$6 RETURNING *`,
//       [name, email, job, rate, isActive, id]
//     );
//     return rows[0];
//   }


//   export const deleteClient = async (id) => {
//   const { rowCount } = await query("DELETE FROM client_tb WHERE id=$1", [id]);
//   return rowCount > 0; 
//   }



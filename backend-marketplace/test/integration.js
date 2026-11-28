const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
require('dotenv').config({quiet:true});
const sequelize = require('../src/config/database');
const Product = require('../src/models/Product');
const base = 'http://localhost:3001/api/products';
const results=[];
async function request(method,url,data,status){const r=await fetch(url,{method,headers:{'Content-Type':'application/json'},body:data?JSON.stringify(data):undefined});const b=await r.json();assert.equal(r.status,status);assert.equal(b.success,status<400);results.push({method,url,status:r.status,result:'PASS'});return b.data;}
(async()=>{let id;try{
await sequelize.authenticate();
const [web]=await sequelize.query("SELECT id,nombre,precio FROM products WHERE nombre='Mouse de prueba web'");
if(web.length){assert.equal(Number(web[0].precio),99.9);results.push({test:'Persistencia SQL del registro editado desde el frontend',data:web[0],result:'PASS'});}
const list=await request('GET',base,null,200);assert.ok(list.length>=5);
await request('GET',`${base}/${list[0].id}`,null,200);
const p=await request('POST',base,{nombre:'Producto temporal integración',precio:10.5,descripcion:'Prueba automática desechable'},201);id=p.id;
assert.ok(await Product.findByPk(id));
await request('PUT',`${base}/${id}`,{nombre:'Producto temporal integración actualizado',precio:12.75,descripcion:null},200);
assert.equal(Number((await Product.findByPk(id)).precio),12.75);
await request('POST',base,{nombre:'',precio:-1},400);
await request('POST',base,{nombre:'Error precio',precio:''},400);
await request('GET',`${base}/abc`,null,400);
await request('DELETE',`${base}/${id}`,null,200);assert.equal(await Product.findByPk(id),null);id=null;
await request('GET',`${base}/${p.id}`,null,404);
await request('PUT',`${base}/${p.id}`,{nombre:'No existe',precio:1},404);
await request('DELETE',`${base}/${p.id}`,null,404);
console.log(JSON.stringify(results,null,2));
fs.writeFileSync(path.resolve(__dirname,'../../docs/resultados-integracion.json'),JSON.stringify({date:new Date().toISOString(),database:'TiDB Cloud Starter / marketplace_lab15',tls:'rejectUnauthorized=true',results},null,2));
}catch(e){console.error(e);process.exitCode=1;}finally{if(id)await Product.destroy({where:{id}});await sequelize.close();}})();

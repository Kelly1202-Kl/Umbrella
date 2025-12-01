import {Pool} from "pg"

const url = "postgresql://neondb_owner:npg_bZWzeOMEI81X@ep-noisy-tooth-ac1ensbv-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require";

const database = new Pool({
    connectionString: url
})

 export default database;